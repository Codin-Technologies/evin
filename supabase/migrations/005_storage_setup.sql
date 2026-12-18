insert into storage.buckets (id, name, public, file_size_limit)
values
  ('application-documents','application-documents',false,5242880),
  ('course-materials','course-materials',false,15728640),
  ('assignment-submissions','assignment-submissions',false,5242880)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;

alter table storage.objects enable row level security;
grant usage on schema storage to authenticated;
revoke all on storage.objects from anon;
grant select, insert, delete on storage.objects to authenticated;

do $$
declare p record;
begin
  for p in
    select policyname
    from pg_policies
    where schemaname = 'storage' and tablename = 'objects'
      and policyname = any(array[
        'application_docs_owner_upload','application_docs_authorized_read',
        'application_docs_owner_delete','course_materials_teacher_upload','course_materials_authorized_read',
        'course_materials_teacher_delete','submission_owner_upload','submission_authorized_read',
        'submission_owner_delete'
      ])
  loop
    execute format('drop policy %I on storage.objects', p.policyname);
  end loop;
end $$;

create policy application_docs_owner_upload on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'application-documents'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
create policy application_docs_authorized_read on storage.objects
  for select to authenticated
  using (
    bucket_id = 'application-documents'
    and exists (
      select 1 from public.application_documents d
      join public.applications a on a.id = d.application_id
      where d.stored_name = name
        and (
          private.is_staff(auth.uid())
          or (a.user_id = auth.uid() and a.status not in ('rejected','withdrawn'))
        )
    )
  );
create policy application_docs_owner_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'application-documents'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy course_materials_teacher_upload on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'course-materials'
    and private.can_teach_programme(auth.uid(), (storage.foldername(name))[1])
  );
create policy course_materials_authorized_read on storage.objects
  for select to authenticated
  using (
    bucket_id = 'course-materials'
    and exists (
      select 1 from public.lesson_resources r
      where r.stored_name = name
        and private.can_read_lesson(auth.uid(), r.lesson_id)
    )
  );
create policy course_materials_teacher_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'course-materials'
    and private.can_teach_programme(auth.uid(), (storage.foldername(name))[1])
  );

create policy submission_owner_upload on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'assignment-submissions'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
create policy submission_authorized_read on storage.objects
  for select to authenticated
  using (
    bucket_id = 'assignment-submissions'
    and exists (
      select 1 from public.submissions s
      join public.assignments a on a.id = s.assignment_id
      where s.stored_name = name
        and (s.user_id = auth.uid() or private.can_teach_programme(auth.uid(), a.programme_slug))
    )
  );
create policy submission_owner_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'assignment-submissions'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
