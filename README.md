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

## Public website (2026 redesign)
Main navigation, as agreed with Evin: **About Evin** (dropdown), **Research & Insights**, **News & Events**,
**Contact Us**, **Student Login**.

| Route | Page |
|---|---|
| `/` | Home: intakes, the organisational challenge, three pathways, delivery model, frameworks, founder, impact, Roundtable, insights |
| `/about` | Our story, vision and mission, founder profile |
| `/about/approach` | The five delivery experiences, work-based projects, formats |
| `/about/frameworks` | The four frameworks (diagrams redrawn as SVG in `src/components/Diagrams.tsx`) and books |
| `/about/roundtable` | Managers Roundtable |
| `/programmes`, `/programmes/[slug]` | Pathway overview, comparison and programme pages (listed under About Evin) |
| `/insights` | Research & Insights, with the published reviews |
| `/news-events` | Upcoming programme dates and recent publications |
| `/contact` | Contact details and enquiry form |
| `/student-portal` | "Coming soon" page for Student Login (not indexed) |

`/learning-experience` and `/corporate-training` were retired and redirect to `/about/approach` (`next.config.mjs`).

Design: Heebo (headings) and Open Sans (body) via `next/font`, matching the reference design the client chose; colours from the official logo, defined as
`evin-*` tokens in `tailwind.config.ts`. Shared building blocks live in `src/components/ui.tsx`.

## Editing content
- Site-wide copy (challenges, pathways, experiences, founder, frameworks, books, event dates): `src/lib/content.ts`.
- Programmes (fees, dates, audience): `src/lib/programmes.ts`. Keep `EVENTS` in `content.ts` in step with programme dates.
- Contact details and navigation: `src/lib/site.ts`.
- Published reports and case studies: `src/lib/insights.ts` (only items with `approved: true` appear).
- Testimonials ("What Students Say" on the home page): `TESTIMONIALS` in `src/lib/content.ts`. Entries with
  `sample: true` appear only in development; a production build hides them, and hides the whole section until at
  least one real, consented quote exists. Optional background photo: `public/images/feedback-bg.jpg`.
- Images: official logo `public/brand/evin-logo.png`, founder photo `public/people/edward-ndilanha.jpg`.

## Forms
Website-only phase: the public forms (contact, programme registration, Roundtable) use `src/components/MailForm.tsx`,
which validates in the browser and opens a pre-filled email to info@evin.ac.tz. Nothing is stored by the site.
When the database is connected, `src/components/EnquiryForm.tsx` and the API below can replace it.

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
