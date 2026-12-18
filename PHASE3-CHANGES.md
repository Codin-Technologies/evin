# Phase 3 added: the learning portal

Your own files are untouched. No new dependencies: `package.json` and `pnpm-lock.yaml` are unchanged.

## Existing (Phase 2) files that were modified (8)
| File | Change |
|---|---|
| `src/db/schema.ts` | Added the Phase 3 tables (enrolments, courses, modules, lessons, resources, progress, notes, live sessions, assignments, submissions, programme staff) |
| `drizzle/meta/_journal.json` | Registers the new migration |
| `src/lib/storage.ts` | Files now live in separate areas (applications, resources, submissions); Word, Excel and PowerPoint accepted for course files |
| `src/components/ActionForm.tsx` | Checkbox, date-time and per-field file types |
| `src/components/Account.tsx` | Progress bar, live-session row; dates now shown in East Africa Time |
| `src/app/dashboard/layout.tsx` | Uses the new shared `AccountShell` |
| `src/app/admin/layout.tsx` | Adds a "Programmes" link |
| `src/app/admin/applications/[ref]/page.tsx` | Adds the "Enrol in programme" button for approved applications |

## New files
- `drizzle/0001_*.sql`, `drizzle/meta/0001_snapshot.json`: the local PGlite migration; production uses ordered Supabase migrations
- `src/lib/services/lms.ts` (+ test), `src/lib/lms-utils.ts` (+ test)
- `src/app/actions/lms.ts`, `src/components/AccountShell.tsx`
- Learner: `src/app/learn/**` (dashboard, programme outline, lesson player, assignments)
- Instructor: `src/app/teach/**` (dashboard, course content, live sessions, assignments, grading, learner progress)
- Admin: `src/app/admin/programmes/**` (assign instructors, enrol learners)
- Secure downloads: `src/app/api/resources/[id]`, `src/app/api/submissions/[id]`

## How it works
1. An administrator approves an application, then presses **Enrol in programme** (or enrols by email on Admin → Programmes → the programme).
2. An administrator gives a user the **Instructor** role (Admin → Users), then adds them to a programme (Admin → Programmes). Instructors only see programmes they are assigned to.
3. The instructor builds courses at **Teaching → Manage programme**. Everything starts as a draft and is hidden until published.
4. Learners use **My learning**: outline, lessons, progress, notes, live sessions and assignments.

## Run
```
pnpm install      # nothing new to install
pnpm dev
pnpm test
```

For production database setup and Auth/RLS configuration, use [the Supabase deployment guide](./supabase/README.md).
