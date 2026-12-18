create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.users (id, email, full_name, phone, role, status, email_verified_at)
  values (
    new.id,
    new.email,
    coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'), ''), split_part(coalesce(new.email, ''), '@', 1)),
    nullif(trim(new.raw_user_meta_data->>'phone'), ''),
    'student',
    'active',
    new.email_confirmed_at
  )
  on conflict (id) do update
    set email = excluded.email,
        email_verified_at = excluded.email_verified_at;

  insert into public.user_profiles (user_id) values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

revoke all on function public.handle_new_auth_user() from public, anon, authenticated;

-- Role and status are deliberately not sourced from user-editable Auth metadata.
create or replace function public.sync_auth_email_confirmation()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  update public.users
    set email = new.email,
        email_verified_at = new.email_confirmed_at
    where id = new.id;
  return new;
end;
$$;

drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated
  after update of email_confirmed_at, email on auth.users
  for each row execute function public.sync_auth_email_confirmation();

revoke all on function public.sync_auth_email_confirmation() from public, anon, authenticated;

do $$ begin
  alter table public.users
    add constraint users_auth_user_id_fkey
    foreign key (id) references auth.users(id) on delete cascade;
exception when duplicate_object then null;
end $$;
