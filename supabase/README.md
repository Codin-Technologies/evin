# Supabase setup and deployment

The LMS uses Supabase Auth as its only identity provider. `public.users.id` references
`auth.users.id`; passwords, sessions, and verification/recovery tokens are not stored in
the application schema. Application database calls use a server-only PostgreSQL connection
and run as the verified request's `authenticated` or `anon` role, so PostgreSQL RLS applies
to Drizzle queries as well as direct Supabase API requests.

## Application data model

| Entity | Purpose and relationships |
| --- | --- |
| `users` | Supabase Auth identity mirror, confirmation state, profile basics, app role and account status. |
| `user_profiles` | Optional country, organisation, job title and education; one-to-one with `users`. |
| `programmes` | Reference catalogue and application visibility; parent of applications, enrolments, staff, courses, sessions and assignments. |
| `applications` | Applicant answers, status and reference; belongs to a user and programme. Partial unique index allows one active application per user/programme. |
| `application_messages`, `application_documents` | Applicant/staff conversation and private document metadata; child records of an application. |
| `enquiries` | Public contact/enquiry submissions, visible to management staff. |
| `enrolments`, `programme_staff` | Programme membership and instructor/facilitator assignments; unique user/programme enrolment. |
| `courses`, `modules`, `lessons`, `lesson_resources` | Course tree and private resource metadata; modules belong to courses and lessons belong to modules. |
| `lesson_progress`, `lesson_notes` | Per-user lesson completion/visits and private notes; keyed by user/lesson. |
| `live_sessions` | Programme meeting schedule and meeting link. |
| `assignments`, `submissions` | Programme assignments and one submission per learner/assignment; submissions may be graded by assigned teaching staff. |
| `email_templates`, `email_outbox` | Application-notification templates and delivery log. Supabase Auth emails are configured separately. |
| `audit_logs` | Management and workflow audit events. |

No separate organisations, instructor, payment/transaction, certificate, or assessment-question
tables are included: those workflows/entities are not implemented in the current application.
`programme_staff` represents the actual instructor/facilitator assignment model.

## Roles and database access

| Actor | Access |
| --- | --- |
| Anonymous | Read published programme catalogue; submit public enquiries. No access to application, learner, or storage records. |
| Student | Own profile, applications and non-internal conversation, eligible application documents, own enrolments/progress/notes/submissions; published learning material only for enrolled programmes. |
| Instructor/facilitator | Assigned programme content, sessions, learner rosters/progress/submissions and grading; cannot manage roles or enrolments. |
| Programme manager | Application, enquiry and programme/LMS management. |
| Admin | Management plus user/status and email-template administration. |
| Super admin | Admin permissions plus role assignment. |
| Corporate admin | No additional permissions are implemented yet. |

RLS is enforced in PostgreSQL, including Storage object ownership. The private
`application-documents`, `course-materials`, and `assignment-submissions` buckets are scoped
to the relevant application, assigned programme, or learner/assignment. Application documents
are never public.

## Apply migrations to a fresh project

1. In Supabase, verify this is the intended new project and the `public` schema is empty.
2. Open **SQL Editor** and run each file, in order, as a separate script:
   `migrations/001_initial_schema.sql`,
   `migrations/002_auth_integration.sql`,
   `migrations/003_roles_and_permissions.sql`,
   `migrations/004_row_level_security.sql`,
   `migrations/005_storage_setup.sql`,
   `migrations/006_seed_reference_data.sql`.
3. Confirm the three Storage buckets exist and are private. Inspect the policies before
   granting any additional roles or changing bucket visibility.
4. Configure the Auth settings below, then register and confirm the first administrator.
5. In SQL Editor, promote that verified account. Replace the email with the exact account
   address and confirm one row is updated:

   ```sql
   update public.users
   set role = 'super_admin'
   where email = lower('first.admin@example.com')
     and email_verified_at is not null
     and status = 'active';
   ```

   Do not expose this bootstrap operation through an application endpoint. Thereafter, only
   a super admin can assign roles through the protected admin action/RPC.

The migrations are idempotent for their own objects/policies. Use the same order if manually
reapplying them; Supabase CLI migration history is preferable for repeat deployments.

## Supabase Dashboard configuration

- **Authentication → Providers → Email:** enable email/password sign-in, keep email
  confirmation required, and disable phone sign-up unless the application is extended for it.
- **Authentication → URL Configuration:** set Site URL to the production `APP_URL`. Add
  `https://<production-host>/auth/callback` and `http://localhost:3000/auth/callback` to
  the redirect allow list. Add any preview-host callbacks only when those hosts are trusted.
- **Authentication → Email Templates:** customize confirmation and password-recovery
  templates. Keep Supabase's `{{ .ConfirmationURL }}` link so it returns through the
  configured callback. Recovery returns users to the app's password-reset screen.
- **Authentication → SMTP Settings:** configure production SMTP and a verified sender.
  Supabase Auth email delivery is separate from the application's optional SMTP settings
  used for application-status notifications.
- Keep the private `private` database schema out of the PostgREST exposed-schema list.

## Environment and runtime

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or the legacy
  anon key) from the project API settings.
- `APP_URL` to the canonical app origin. It is used in verification/recovery redirects and
  application notification links.
- `DATABASE_URL` to the Supabase PostgreSQL connection URI, preferably the session pooler.
  It is server-only and must connect with a role able to `SET LOCAL ROLE authenticated` and
  `SET LOCAL ROLE anon`. Do not prefix it with `NEXT_PUBLIC_`. No service-role key is needed
  or used by the application.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `MAIL_FROM` only if
  application-notification email delivery is required.

Do not run the legacy Drizzle migration history against Supabase. PostgreSQL startup uses the
ordered `supabase/migrations` scripts; embedded PGlite tests have a final local cleanup
migration for the retired custom-auth tables.

## Verification and outstanding setup

Local checks (`pnpm lint`, `pnpm test`, and `pnpm build`) cover TypeScript and existing
business-flow tests. They do not prove remote email delivery, Auth confirmation/recovery,
PostgreSQL role switching, RLS policy behavior, or Storage permissions. Those require the
Dashboard configuration above and execution against the actual Supabase project.

The project URL and publishable key alone are insufficient to apply remote DDL or run those
end-to-end checks. Until an authorized database connection is configured and the ordered
migrations are applied, the Supabase project remains undeployed.
