# Evin School of Management: Phase 1 public website

Next.js 14 (App Router) · TypeScript (strict) · Tailwind CSS.

## Run
```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint       # type-check
npm test           # form validation tests
```
Set `NEXT_PUBLIC_SITE_URL` (e.g. https://evin.ac.tz) for canonical URLs, sitemap and Open Graph.

## What is included (Phase 1)
Home, About, Programmes (directory + comparison), three programme landing pages
(`/programmes/[slug]`), Learning Experience, Corporate Training, Research & Insights
(filters + search), News & Events, Contact, Student Login placeholder, 404,
`sitemap.xml`, `robots.txt`, page metadata and JSON-LD.

## Editing content
- Programmes: `src/lib/programmes.ts` (fees, dates, audience, forms). One template renders all three.
- Contact details, navigation: `src/lib/site.ts`.
- Published reports and case studies: `src/lib/insights.ts` (only items with `approved: true` appear).
- Anything shown as "[To be confirmed by Evin]" is a placeholder: nothing has been invented.

## Forms
Public enquiries post to `/api/enquiry`. Fields and rules live in `src/lib/forms.ts` and are
validated on the server (required, email, phone, select options, length), with a honeypot
and a per-IP rate limit. Enquiries and application/LMS data are stored in Supabase PostgreSQL.

## Known Phase 1 limits (resolved in Phase 2)
- Submissions are stored in a local file, which works on a VPS/Node host but NOT on serverless hosting.
  Phase 2 moves them to PostgreSQL (Drizzle) with admin review and email notifications.
- The rate limiter is in-memory (per server instance).
- Content is edited in code until the administration portal exists.
- Not yet connected: Google Maps, analytics, WhatsApp number confirmation, social links.
- No images yet: add real photography and the original logo files (SVG/AI) when Evin supplies them.

## Learning portal
Programme courses with modules and lessons (reading, YouTube or Vimeo video, documents, external links),
file downloads, learner progress and personal notes, continue-learning, live sessions (Zoom, Google Meet or
Teams links entered by instructors, shown in East Africa Time), assignments with deadlines and grading,
an instructor dashboard and an admin screen for enrolment and teaching staff. See `PHASE3-CHANGES.md`.
Evin does not host video or video calls: lessons embed YouTube or Vimeo, and live sessions use the meeting links you paste in.
Enrolment is manual for now (an administrator enrols approved applicants). Payment workflows are not implemented.

## Supabase deployment

The application uses Supabase Auth, PostgreSQL with strict RLS, and private Storage buckets.
Follow [the Supabase deployment guide](./supabase/README.md) to configure Auth, environment
variables, apply the ordered migrations, and bootstrap the first administrator.
