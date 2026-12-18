alter table public.users enable row level security;
alter table public.user_profiles enable row level security;
alter table public.programmes enable row level security;
alter table public.applications enable row level security;
alter table public.application_messages enable row level security;
alter table public.application_documents enable row level security;
alter table public.enquiries enable row level security;
alter table public.email_outbox enable row level security;
alter table public.email_templates enable row level security;
alter table public.audit_logs enable row level security;
alter table public.enrolments enable row level security;
alter table public.programme_staff enable row level security;
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_resources enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.lesson_notes enable row level security;
alter table public.live_sessions enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;

do $$
declare p record;
begin
  for p in
    select schemaname, tablename, policyname
    from pg_policies
    where (schemaname = 'public' and policyname = any(array[
      'programmes_public_read','users_read_self_or_staff','users_update_self_or_admin',
      'profiles_read_self_or_staff','profiles_insert_self','profiles_update_self_or_staff',
      'applications_read_owner_or_staff','applications_insert_owner','applications_update_owner_or_staff',
      'application_messages_read','application_messages_insert','application_documents_read','application_documents_insert',
      'enquiries_public_insert','enquiries_staff_read','enquiries_staff_update',
      'email_outbox_staff_all','email_outbox_owner_insert','email_outbox_owner_update','email_outbox_owner_read',
      'email_templates_staff_read','email_templates_admin_write','audit_read_staff','audit_insert_actor',
      'enrolments_read_owner_or_staff','enrolments_admin_insert','enrolments_admin_update',
      'programme_staff_read_self_or_admin','programme_staff_admin_write',
      'courses_read_accessible','courses_staff_write','modules_read_accessible','modules_staff_write',
      'lessons_read_accessible','lessons_staff_write','lesson_resources_read_accessible','lesson_resources_staff_write',
      'progress_owner_or_teacher_read','progress_owner_write','notes_owner_only',
      'live_sessions_read_accessible','live_sessions_staff_write','assignments_read_accessible','assignments_staff_write',
      'submissions_read_owner_or_teacher','submissions_insert_owner','submissions_update_owner_or_teacher'
    ]))
  loop
    execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
  end loop;
end $$;

grant select on public.programmes to anon, authenticated;
grant select, update on public.users to authenticated;
grant select, insert, update on public.user_profiles to authenticated;
grant select on public.applications to authenticated;
grant insert (reference, user_id, programme_slug, answers) on public.applications to authenticated;
grant update (status, updated_at, decided_at) on public.applications to authenticated;
grant select, insert on public.application_messages to authenticated;
grant select, insert on public.application_documents to authenticated;
grant select, insert, update on public.enquiries to anon, authenticated;
grant select, insert on public.email_outbox to authenticated;
grant update (status, error, sent_at) on public.email_outbox to authenticated;
grant select, insert, update on public.email_templates to authenticated;
grant select, insert on public.audit_logs to authenticated;
grant select, insert, update on public.enrolments to authenticated;
grant select, insert, delete on public.programme_staff to authenticated;
grant select, insert, update, delete on public.courses, public.modules, public.lessons,
  public.lesson_resources, public.live_sessions, public.assignments to authenticated;
grant select, insert, update, delete on public.lesson_progress, public.lesson_notes to authenticated;
grant select on public.submissions to authenticated;
grant insert (assignment_id, user_id, body, filename, stored_name, mime, size) on public.submissions to authenticated;
grant update (body, filename, stored_name, mime, size, points, feedback, graded_at, graded_by) on public.submissions to authenticated;
grant usage, select on all sequences in schema public to authenticated;

create policy programmes_public_read on public.programmes for select to anon, authenticated
  using (published or private.is_staff(auth.uid()));

create policy users_read_self_or_staff on public.users for select to authenticated
  using (private.can_view_user(auth.uid(), id));
create policy users_update_self_or_admin on public.users for update to authenticated
  using (private.is_active_user(auth.uid()) and (id = auth.uid() or private.has_role(auth.uid(), array['super_admin','admin']::public.role[])))
  with check (private.is_active_user(auth.uid()) and (id = auth.uid() or private.has_role(auth.uid(), array['super_admin','admin']::public.role[])));
revoke update on public.users from authenticated;
grant update (full_name, phone) on public.users to authenticated;

create policy profiles_read_self_or_staff on public.user_profiles for select to authenticated
  using (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.is_staff(auth.uid())));
create policy profiles_insert_self on public.user_profiles for insert to authenticated
  with check (private.is_active_user(auth.uid()) and user_id = auth.uid());
create policy profiles_update_self_or_staff on public.user_profiles for update to authenticated
  using (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.is_staff(auth.uid())))
  with check (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.is_staff(auth.uid())));

create policy applications_read_owner_or_staff on public.applications for select to authenticated
  using (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.is_staff(auth.uid())));
create policy applications_insert_owner on public.applications for insert to authenticated
  with check (private.is_active_user(auth.uid()) and user_id = auth.uid() and status = 'submitted');
create policy applications_update_owner_or_staff on public.applications for update to authenticated
  using (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.is_staff(auth.uid())))
  with check (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.is_staff(auth.uid())));

create policy application_messages_read on public.application_messages for select to authenticated
  using (
    private.is_active_user(auth.uid()) and (
    private.is_staff(auth.uid())
    or (kind <> 'internal' and exists (
      select 1 from public.applications a
      where a.id = application_id and a.user_id = auth.uid()
    ))
    )
  );
create policy application_messages_insert on public.application_messages for insert to authenticated
  with check (
    private.is_active_user(auth.uid()) and author_id = auth.uid()
    and (private.is_staff(auth.uid()) or (kind = 'from_applicant' and exists (
      select 1 from public.applications a
      where a.id = application_id and a.user_id = auth.uid()
    )))
  );

create policy application_documents_read on public.application_documents for select to authenticated
  using (
    private.is_active_user(auth.uid()) and (
      private.is_staff(auth.uid())
      or exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid() and a.status not in ('rejected','withdrawn'))
    )
  );
create policy application_documents_insert on public.application_documents for insert to authenticated
  with check (
    private.is_active_user(auth.uid()) and uploaded_by = auth.uid()
    and split_part(stored_name, '/', 1) = auth.uid()::text
    and split_part(stored_name, '/', 2) = application_id::text
    and exists (select 1 from public.applications a where a.id = application_id and a.user_id = auth.uid() and a.status not in ('rejected','withdrawn'))
  );

create policy enquiries_public_insert on public.enquiries for insert to anon, authenticated
  with check (status = 'new' and (auth.uid() is null or private.is_active_user(auth.uid())));
create policy enquiries_staff_read on public.enquiries for select to authenticated
  using (private.is_staff(auth.uid()));
create policy enquiries_staff_update on public.enquiries for update to authenticated
  using (private.is_staff(auth.uid())) with check (private.is_staff(auth.uid()));

create policy email_outbox_staff_all on public.email_outbox for all to authenticated
  using (private.is_staff(auth.uid())) with check (private.is_staff(auth.uid()));
create policy email_outbox_owner_insert on public.email_outbox for insert to authenticated
  with check (private.is_active_user(auth.uid()) and lower("to") = lower(auth.jwt()->>'email') and status = 'queued');
create policy email_outbox_owner_update on public.email_outbox for update to authenticated
  using (private.is_active_user(auth.uid()) and lower("to") = lower(auth.jwt()->>'email'))
  with check (private.is_active_user(auth.uid()) and lower("to") = lower(auth.jwt()->>'email'));
create policy email_outbox_owner_read on public.email_outbox for select to authenticated
  using (private.is_active_user(auth.uid()) and lower("to") = lower(auth.jwt()->>'email'));
create policy email_templates_staff_read on public.email_templates for select to authenticated
  using (private.is_staff(auth.uid()));
create policy email_templates_admin_write on public.email_templates for all to authenticated
  using (private.has_role(auth.uid(), array['super_admin','admin']::public.role[]))
  with check (private.has_role(auth.uid(), array['super_admin','admin']::public.role[]));

create policy audit_read_staff on public.audit_logs for select to authenticated
  using (private.is_staff(auth.uid()));
create policy audit_insert_actor on public.audit_logs for insert to authenticated
  with check (
    actor_id = auth.uid() and (
      private.is_staff(auth.uid())
      or (
        entity = 'application'
        and action in ('application.submitted','application.reply','application.withdrawn')
        and exists (select 1 from public.applications a
          where a.id::text = entity_id and a.user_id = auth.uid())
      )
      or (
        action = 'submission.graded' and entity = 'submission'
        and exists (select 1 from public.submissions s
          join public.assignments a on a.id = s.assignment_id
          where s.id::text = entity_id and private.can_teach_programme(auth.uid(), a.programme_slug))
      )
      or (
        action in ('course.deleted','module.deleted','lesson.deleted','assignment.deleted','resource.deleted')
        and (
          (entity = 'course' and exists (select 1 from public.courses c
            where c.id::text = entity_id and private.can_teach_programme(auth.uid(), c.programme_slug)))
          or (entity = 'module' and exists (select 1 from public.modules m
            join public.courses c on c.id = m.course_id
            where m.id::text = entity_id and private.can_teach_programme(auth.uid(), c.programme_slug)))
          or (entity = 'lesson' and exists (select 1 from public.lessons l
            join public.modules m on m.id = l.module_id join public.courses c on c.id = m.course_id
            where l.id::text = entity_id and private.can_teach_programme(auth.uid(), c.programme_slug)))
          or (entity = 'assignment' and exists (select 1 from public.assignments a
            where a.id::text = entity_id and private.can_teach_programme(auth.uid(), a.programme_slug)))
          or (entity = 'resource' and exists (select 1 from public.lesson_resources r
            join public.lessons l on l.id = r.lesson_id join public.modules m on m.id = l.module_id
            join public.courses c on c.id = m.course_id
            where r.id::text = entity_id and private.can_teach_programme(auth.uid(), c.programme_slug)))
        )
      )
    )
  );

create policy enrolments_read_owner_or_staff on public.enrolments for select to authenticated
  using (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.can_teach_programme(auth.uid(), programme_slug)));
create policy enrolments_admin_insert on public.enrolments for insert to authenticated
  with check (private.is_staff(auth.uid()));
create policy enrolments_admin_update on public.enrolments for update to authenticated
  using (private.is_staff(auth.uid())) with check (private.is_staff(auth.uid()));

create policy programme_staff_read_self_or_admin on public.programme_staff for select to authenticated
  using (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.is_staff(auth.uid())));
create policy programme_staff_admin_write on public.programme_staff for all to authenticated
  using (private.is_staff(auth.uid())) with check (private.is_staff(auth.uid()));

create policy courses_read_accessible on public.courses for select to authenticated
  using (
    private.can_teach_programme(auth.uid(), programme_slug)
    or (published and private.is_enrolled(auth.uid(), programme_slug))
  );
create policy courses_staff_write on public.courses for all to authenticated
  using (private.can_teach_programme(auth.uid(), programme_slug))
  with check (private.can_teach_programme(auth.uid(), programme_slug));

create policy modules_read_accessible on public.modules for select to authenticated
  using (
    private.can_teach_programme(auth.uid(), private.programme_for_course(course_id))
    or exists (
      select 1 from public.courses c where c.id = course_id
        and c.published and private.is_enrolled(auth.uid(), c.programme_slug)
    )
  );
create policy modules_staff_write on public.modules for all to authenticated
  using (private.can_teach_programme(auth.uid(), private.programme_for_course(course_id)))
  with check (private.can_teach_programme(auth.uid(), private.programme_for_course(course_id)));

create policy lessons_read_accessible on public.lessons for select to authenticated
  using (
    private.can_teach_programme(auth.uid(), private.programme_for_module(module_id))
    or (published and exists (
      select 1 from public.modules m join public.courses c on c.id = m.course_id
      where m.id = module_id and c.published and private.is_enrolled(auth.uid(), c.programme_slug)
    ))
  );
create policy lessons_staff_write on public.lessons for all to authenticated
  using (private.can_teach_programme(auth.uid(), private.programme_for_module(module_id)))
  with check (private.can_teach_programme(auth.uid(), private.programme_for_module(module_id)));

create policy lesson_resources_read_accessible on public.lesson_resources for select to authenticated
  using (private.can_read_lesson(auth.uid(), lesson_id));
create policy lesson_resources_staff_write on public.lesson_resources for all to authenticated
  using (private.can_teach_programme(auth.uid(), private.programme_for_lesson(lesson_id)))
  with check (
    private.can_teach_programme(auth.uid(), private.programme_for_lesson(lesson_id))
    and split_part(stored_name, '/', 1) = private.programme_for_lesson(lesson_id)
    and split_part(stored_name, '/', 2) = lesson_id::text
  );

create policy progress_owner_or_teacher_read on public.lesson_progress for select to authenticated
  using (private.is_active_user(auth.uid()) and (user_id = auth.uid() or private.can_teach_programme(auth.uid(), private.programme_for_lesson(lesson_id))));
create policy progress_owner_write on public.lesson_progress for all to authenticated
  using (private.is_active_user(auth.uid()) and user_id = auth.uid() and private.can_read_lesson(auth.uid(), lesson_id))
  with check (private.is_active_user(auth.uid()) and user_id = auth.uid() and private.can_read_lesson(auth.uid(), lesson_id));

create policy notes_owner_only on public.lesson_notes for all to authenticated
  using (private.is_active_user(auth.uid()) and user_id = auth.uid() and private.can_read_lesson(auth.uid(), lesson_id))
  with check (private.is_active_user(auth.uid()) and user_id = auth.uid() and private.can_read_lesson(auth.uid(), lesson_id));

create policy live_sessions_read_accessible on public.live_sessions for select to authenticated
  using (private.can_access_programme(auth.uid(), programme_slug));
create policy live_sessions_staff_write on public.live_sessions for all to authenticated
  using (private.can_teach_programme(auth.uid(), programme_slug))
  with check (private.can_teach_programme(auth.uid(), programme_slug));

create policy assignments_read_accessible on public.assignments for select to authenticated
  using (
    private.can_teach_programme(auth.uid(), programme_slug)
    or (published and private.is_enrolled(auth.uid(), programme_slug))
  );
create policy assignments_staff_write on public.assignments for all to authenticated
  using (private.can_teach_programme(auth.uid(), programme_slug))
  with check (private.can_teach_programme(auth.uid(), programme_slug));

create policy submissions_read_owner_or_teacher on public.submissions for select to authenticated
  using (
    private.is_active_user(auth.uid()) and (
    user_id = auth.uid()
    or exists (select 1 from public.assignments a
      where a.id = assignment_id and private.can_teach_programme(auth.uid(), a.programme_slug))
    )
  );
create policy submissions_insert_owner on public.submissions for insert to authenticated
  with check (
    private.is_active_user(auth.uid()) and user_id = auth.uid()
    and (stored_name is null or (
      split_part(stored_name, '/', 1) = auth.uid()::text
      and split_part(stored_name, '/', 2) = assignment_id::text
    ))
    and exists (select 1 from public.assignments a
      where a.id = assignment_id and a.published and private.is_enrolled(auth.uid(), a.programme_slug)
        and (a.allow_late or a.due_at is null or a.due_at >= now()))
  );
create policy submissions_update_owner_or_teacher on public.submissions for update to authenticated
  using (
    private.is_active_user(auth.uid()) and (
    (user_id = auth.uid() and graded_at is null and exists (
      select 1 from public.assignments a
      where a.id = assignment_id and (a.allow_late or a.due_at is null or a.due_at >= now())
    ))
    or exists (select 1 from public.assignments a
      where a.id = assignment_id and private.can_teach_programme(auth.uid(), a.programme_slug))
    )
  )
  with check (
    private.is_active_user(auth.uid()) and (
    (user_id = auth.uid() and graded_at is null and exists (
      select 1 from public.assignments a
      where a.id = assignment_id and (a.allow_late or a.due_at is null or a.due_at >= now())
    ))
    or exists (select 1 from public.assignments a
      where a.id = assignment_id and private.can_teach_programme(auth.uid(), a.programme_slug))
    )
    and (stored_name is null or (
      split_part(stored_name, '/', 1) = user_id::text
      and split_part(stored_name, '/', 2) = assignment_id::text
    ))
  );
