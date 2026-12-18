# Phase 2 added to your project

Your Phase 1 work (programme content, fees, client logos, review pages, wide layout, phone and address) is untouched.

## Your files that were modified (5)
| File | What changed |
|---|---|
| `src/app/login/page.tsx` | Replaced the "contact Evin" placeholder with a real sign-in page |
| `src/app/api/enquiry/route.ts` | Enquiries now save to the database instead of `data/submissions.jsonl` |
| `src/app/programmes/[slug]/page.tsx` | Only the Apply section: programmes that accept applications show an "Apply online" button; the interest form is unchanged |
| `src/app/robots.ts` | Also hides /register, /dashboard, /admin and /apply from search engines |
| `src/app/learning-experience/page.tsx` | Fixed a bug already in your upload: `Btn` was used but not imported, which broke the build |
| `package.json`, `next.config.mjs`, `.gitignore`, `pnpm-lock.yaml` | New dependencies and scripts, server packages and security headers, ignore `.data` and `storage` |

## Delete this file
`package-lock.json`: you use pnpm, and two lockfiles will disagree. (`pnpm-lock.yaml` is already updated.)

## New files
- `src/db/` (schema and database setup) and `drizzle/` (local PGlite migrations), `drizzle.config.ts`
- `src/lib/` roles, rate limit, mail, mail-templates, session, storage, and `services/` (applications, admin) with tests
- Supabase Auth clients and callback, ordered Supabase SQL migrations, and the RLS-scoped PostgreSQL adapter
- `src/app/actions/` (server actions), `src/app/api/documents/[id]`, `src/app/api/admin/applications.csv`
- Pages: `register`, `forgot-password`, `reset-password`, `verify-email`, `apply/[slug]`, `dashboard/**`, `admin/**`
- Components: `ActionForm.tsx`, `Account.tsx`; `.env.example`

## Run it
```
pnpm install
copy .env.example .env.local     (Windows)   # follow supabase/README.md; DATABASE_URL may be blank for local PGlite
pnpm dev
pnpm test
```
See [the Supabase deployment guide](./supabase/README.md) for dashboard settings, migration order,
environment variables, Auth email configuration and first-administrator setup. Do not configure
an application-managed admin password; Supabase Auth owns all credentials. Leave `DATABASE_URL`
empty only when using the local embedded PGlite database stored in `.data/`.
