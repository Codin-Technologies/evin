create schema if not exists private;

create or replace function private.has_role(_user_id uuid, _roles public.role[])
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
select _user_id = auth.uid() and exists (
    select 1 from public.users
    where id = _user_id and status = 'active' and email_verified_at is not null and role = any(_roles)
  );
$$;

create or replace function private.is_active_user(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
select _user_id = auth.uid() and exists (
    select 1 from public.users
    where id = _user_id and status = 'active' and email_verified_at is not null
  );
$$;

create or replace function private.is_staff(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select private.has_role(_user_id, array['super_admin','admin','programme_manager']::public.role[]);
$$;

create or replace function private.can_teach_programme(_user_id uuid, _programme_slug text)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
select _user_id = auth.uid() and (
  private.is_staff(_user_id) or exists (
    select 1 from public.programme_staff ps
    join public.users u on u.id = ps.user_id and u.status = 'active' and u.email_verified_at is not null
    where ps.user_id = _user_id and ps.programme_slug = _programme_slug
      and u.role in ('instructor','facilitator')
    )
  );
$$;

create or replace function private.is_enrolled(_user_id uuid, _programme_slug text)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
select _user_id = auth.uid() and exists (
    select 1 from public.enrolments e
    join public.users u on u.id = e.user_id and u.status = 'active' and u.email_verified_at is not null
    where e.user_id = _user_id and e.programme_slug = _programme_slug
      and e.status in ('active','completed')
  );
$$;

create or replace function private.can_access_programme(_user_id uuid, _programme_slug text)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
select _user_id = auth.uid() and (
  private.can_teach_programme(_user_id, _programme_slug)
  or private.is_enrolled(_user_id, _programme_slug)
);
$$;

create or replace function private.programme_for_lesson(_lesson_id uuid)
returns text
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select c.programme_slug
  from public.lessons l
  join public.modules m on m.id = l.module_id
  join public.courses c on c.id = m.course_id
  where l.id = _lesson_id;
$$;

create or replace function private.programme_for_course(_course_id uuid)
returns text
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select programme_slug from public.courses where id = _course_id;
$$;

create or replace function private.programme_for_module(_module_id uuid)
returns text
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select c.programme_slug
  from public.modules m join public.courses c on c.id = m.course_id
  where m.id = _module_id;
$$;

create or replace function private.can_view_user(_viewer_id uuid, _target_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, private, pg_temp
as $$
  select _viewer_id = auth.uid()
    and private.is_active_user(_viewer_id)
    and (
      _target_id = _viewer_id
      or private.is_staff(_viewer_id)
      or exists (
        select 1 from public.enrolments e
        join public.users target on target.id = e.user_id
        where e.user_id = _target_id
          and target.status = 'active'
          and target.email_verified_at is not null
          and private.can_teach_programme(_viewer_id, e.programme_slug)
      )
      or exists (
        select 1 from public.programme_staff ps
        join public.users target on target.id = ps.user_id
        where ps.user_id = _target_id
          and target.status = 'active'
          and target.email_verified_at is not null
          and (
            private.can_teach_programme(_viewer_id, ps.programme_slug)
            or private.is_enrolled(_viewer_id, ps.programme_slug)
          )
      )
    );
$$;

create or replace function private.can_read_lesson(_user_id uuid, _lesson_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, private, pg_temp
as $$
select _user_id = auth.uid() and exists (
    select 1
    from public.lessons l
    join public.modules m on m.id = l.module_id
    join public.courses c on c.id = m.course_id
    where l.id = _lesson_id
      and (
        private.can_teach_programme(_user_id, c.programme_slug)
        or (l.published and c.published and private.is_enrolled(_user_id, c.programme_slug))
      )
  );
$$;

create or replace function private.guard_application_update()
returns trigger
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
begin
  if auth.uid() = old.user_id and not private.is_staff(auth.uid()) then
    if new.decided_at is distinct from old.decided_at then
      raise exception 'Applicants cannot change the application decision timestamp';
    end if;
    if not (
      (old.status = 'info_requested' and new.status = 'in_review')
      or (old.status in ('submitted','in_review','info_requested') and new.status = 'withdrawn')
      or (new.status = old.status)
    ) then
      raise exception 'Applicants may only reply to a request or withdraw an active application';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_application_update on public.applications;
create trigger guard_application_update
  before update on public.applications
  for each row execute function private.guard_application_update();

create or replace function private.guard_application_document()
returns trigger
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare application_status public.application_status;
begin
  select status into application_status
  from public.applications
  where id = new.application_id
  for update;

  if not found or application_status in ('rejected','withdrawn') then
    raise exception 'Documents cannot be added to this application';
  end if;
  if (select count(*) from public.application_documents where application_id = new.application_id) >= 8 then
    raise exception 'An application can have at most eight documents';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_application_document on public.application_documents;
create trigger guard_application_document
  before insert on public.application_documents
  for each row execute function private.guard_application_document();

create or replace function private.guard_submission_write()
returns trigger
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare programme_slug text;
begin
  select a.programme_slug into programme_slug
  from public.assignments a where a.id = new.assignment_id;

  if not private.can_teach_programme(auth.uid(), programme_slug) then
    if tg_op = 'UPDATE' and (
      new.points is distinct from old.points
      or new.feedback is distinct from old.feedback
      or new.graded_at is distinct from old.graded_at
      or new.graded_by is distinct from old.graded_by
    ) then
      raise exception 'Only assigned teaching staff can grade submissions';
    end if;
    new.submitted_at := now();
    new.late := exists (
      select 1 from public.assignments a
      where a.id = new.assignment_id and a.due_at is not null and a.due_at < now()
    );
  end if;
  return new;
end;
$$;

drop trigger if exists guard_submission_write on public.submissions;
create trigger guard_submission_write
  before insert or update on public.submissions
  for each row execute function private.guard_submission_write();

revoke all on all functions in schema private from public, anon, authenticated;
grant usage on schema private to authenticated;
grant usage on schema private to anon;
grant execute on function private.has_role(uuid, public.role[]) to authenticated;
grant execute on function private.is_active_user(uuid) to anon, authenticated;
grant execute on function private.is_staff(uuid) to anon, authenticated;
grant execute on function private.can_teach_programme(uuid, text) to authenticated;
grant execute on function private.is_enrolled(uuid, text) to authenticated;
grant execute on function private.can_access_programme(uuid, text) to authenticated;
grant execute on function private.programme_for_lesson(uuid) to authenticated;
grant execute on function private.programme_for_course(uuid) to authenticated;
grant execute on function private.programme_for_module(uuid) to authenticated;
grant execute on function private.can_view_user(uuid, uuid) to authenticated;
grant execute on function private.can_read_lesson(uuid, uuid) to authenticated;

create or replace function public.admin_set_user_role(target_id uuid, new_role public.role)
returns void
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare target_role public.role;
begin
  if not private.has_role(auth.uid(), array['super_admin']::public.role[]) then
    raise exception 'Only a super administrator can assign roles';
  end if;
  if target_id = auth.uid() then
    raise exception 'You cannot change your own role';
  end if;

  select role into target_role from public.users where id = target_id for update;
  if not found then raise exception 'User not found'; end if;
  if target_role = 'super_admin' and new_role <> 'super_admin'
     and (select count(*) from public.users where role = 'super_admin' and status = 'active') <= 1 then
    raise exception 'There must be at least one active super administrator';
  end if;

  update public.users set role = new_role where id = target_id;
  insert into public.audit_logs (actor_id, action, entity, entity_id, meta)
  values (auth.uid(), 'user.role', 'user', target_id::text, jsonb_build_object('from', target_role, 'to', new_role));
end;
$$;

create or replace function public.admin_set_user_status(target_id uuid, new_status public.user_status)
returns void
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  target_role public.role;
  target_status public.user_status;
begin
  if not private.has_role(auth.uid(), array['super_admin','admin']::public.role[]) then
    raise exception 'Insufficient permission to manage users';
  end if;
  if target_id = auth.uid() then raise exception 'You cannot change your own account status'; end if;

  select role, status into target_role, target_status from public.users where id = target_id for update;
  if not found then raise exception 'User not found'; end if;
  if target_role = 'super_admin'
     and not private.has_role(auth.uid(), array['super_admin']::public.role[]) then
    raise exception 'Only a super administrator can change this account';
  end if;
  if target_status = 'active' and new_status = 'suspended'
     and target_role = 'super_admin'
     and (select count(*) from public.users where role = 'super_admin' and status = 'active') <= 1 then
    raise exception 'There must be at least one active super administrator';
  end if;

  update public.users set status = new_status where id = target_id;
  insert into public.audit_logs (actor_id, action, entity, entity_id)
  values (auth.uid(), 'user.' || new_status::text, 'user', target_id::text);
end;
$$;

revoke all on function public.admin_set_user_role(uuid, public.role) from public, anon;
revoke all on function public.admin_set_user_status(uuid, public.user_status) from public, anon;
grant execute on function public.admin_set_user_role(uuid, public.role) to authenticated;
grant execute on function public.admin_set_user_status(uuid, public.user_status) to authenticated;
