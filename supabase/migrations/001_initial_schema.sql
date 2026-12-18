create extension if not exists pgcrypto;

do $$ begin create type public.role as enum
  ('super_admin','admin','programme_manager','instructor','facilitator','student','corporate_admin');
exception when duplicate_object then null; end $$;
do $$ begin create type public.user_status as enum ('active','suspended');
exception when duplicate_object then null; end $$;
do $$ begin create type public.application_status as enum
  ('submitted','in_review','info_requested','approved','rejected','withdrawn');
exception when duplicate_object then null; end $$;
do $$ begin create type public.message_kind as enum ('internal','to_applicant','from_applicant');
exception when duplicate_object then null; end $$;
do $$ begin create type public.lesson_type as enum ('video','document','reading','link');
exception when duplicate_object then null; end $$;
do $$ begin create type public.session_provider as enum ('zoom','meet','teams','other');
exception when duplicate_object then null; end $$;
do $$ begin create type public.enrolment_status as enum ('active','completed','suspended');
exception when duplicate_object then null; end $$;

create table if not exists public.users (
  id uuid primary key,
  email text not null unique,
  full_name text not null,
  phone text,
  role public.role not null default 'student',
  status public.user_status not null default 'active',
  email_verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.user_profiles (
  user_id uuid primary key references public.users(id) on delete cascade,
  country text,
  organisation text,
  job_title text,
  education text,
  updated_at timestamptz not null default now()
);

create table if not exists public.programmes (
  slug text primary key,
  title text not null,
  category text not null,
  accepts_applications boolean not null default false,
  published boolean not null default true
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  user_id uuid not null references public.users(id) on delete restrict,
  programme_slug text not null references public.programmes(slug) on delete restrict,
  status public.application_status not null default 'submitted',
  answers jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  decided_at timestamptz
);

create table if not exists public.application_messages (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  author_id uuid not null references public.users(id) on delete restrict,
  kind public.message_kind not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.application_documents (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  uploaded_by uuid not null references public.users(id) on delete restrict,
  filename text not null,
  stored_name text not null unique,
  mime text not null,
  size integer not null check (size > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  kind text not null,
  programme_slug text,
  data jsonb not null,
  status text not null default 'new' check (status in ('new','handled')),
  created_at timestamptz not null default now()
);

create table if not exists public.email_outbox (
  id uuid primary key default gen_random_uuid(),
  "to" text not null,
  subject text not null,
  body text not null,
  template text,
  status text not null default 'queued' check (status in ('queued','sent','failed')),
  error text,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);

create table if not exists public.email_templates (
  key text primary key,
  subject text not null,
  body text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.users(id) on delete set null,
  action text not null,
  entity text not null,
  entity_id text,
  meta jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.enrolments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete restrict,
  programme_slug text not null references public.programmes(slug) on delete restrict,
  application_id uuid references public.applications(id) on delete set null,
  status public.enrolment_status not null default 'active',
  created_at timestamptz not null default now(),
  constraint enrolments_user_programme_uq unique (user_id, programme_slug)
);

create table if not exists public.programme_staff (
  programme_slug text not null references public.programmes(slug) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (programme_slug, user_id)
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  programme_slug text not null references public.programmes(slug) on delete restrict,
  title text not null,
  summary text,
  position integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  position integer not null default 0
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  title text not null,
  type public.lesson_type not null default 'reading',
  body text,
  video_url text,
  link_url text,
  duration_min integer check (duration_min is null or duration_min > 0),
  position integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_resources (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  filename text not null,
  stored_name text not null unique,
  mime text not null,
  size integer not null check (size > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  user_id uuid not null references public.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz,
  last_visited_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table if not exists public.lesson_notes (
  user_id uuid not null references public.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  body text not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table if not exists public.live_sessions (
  id uuid primary key default gen_random_uuid(),
  programme_slug text not null references public.programmes(slug) on delete restrict,
  title text not null,
  description text,
  instructor_id uuid references public.users(id) on delete set null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  provider public.session_provider not null default 'other',
  meeting_url text not null,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  programme_slug text not null references public.programmes(slug) on delete restrict,
  course_id uuid references public.courses(id) on delete set null,
  title text not null,
  instructions text not null,
  due_at timestamptz,
  max_points integer not null default 100 check (max_points > 0 and max_points <= 1000),
  allow_late boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete restrict,
  body text,
  filename text,
  stored_name text unique,
  mime text,
  size integer check (size is null or size > 0),
  submitted_at timestamptz not null default now(),
  late boolean not null default false,
  points integer,
  feedback text,
  graded_at timestamptz,
  graded_by uuid references public.users(id) on delete set null,
  constraint submissions_assignment_user_uq unique (assignment_id, user_id)
);

create index if not exists applications_user_idx on public.applications(user_id);
create index if not exists applications_programme_status_idx on public.applications(programme_slug, status);
create unique index if not exists applications_one_active_user_programme_uq
  on public.applications(user_id, programme_slug)
  where status in ('submitted','in_review','info_requested','approved');
create index if not exists application_messages_app_idx on public.application_messages(application_id);
create index if not exists application_documents_app_idx on public.application_documents(application_id);
create index if not exists enquiries_kind_idx on public.enquiries(kind, status);
create index if not exists audit_logs_entity_idx on public.audit_logs(entity, entity_id);
create index if not exists enrolments_programme_idx on public.enrolments(programme_slug);
create index if not exists courses_programme_idx on public.courses(programme_slug);
create index if not exists modules_course_idx on public.modules(course_id);
create index if not exists lessons_module_idx on public.lessons(module_id);
create index if not exists lesson_resources_lesson_idx on public.lesson_resources(lesson_id);
create index if not exists live_sessions_programme_idx on public.live_sessions(programme_slug, starts_at);
create index if not exists assignments_programme_idx on public.assignments(programme_slug);
create index if not exists submissions_assignment_idx on public.submissions(assignment_id);
