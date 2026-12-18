import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import * as lms from "@/lib/services/lms";
import { bySlug } from "@/lib/programmes";
import { ActionForm } from "@/components/ActionForm";
import { Panel, ProgressBar, SessionItem, fmtTime } from "@/components/Account";
import { createAssignmentAction, createCourseAction, createLessonAction, createModuleAction, createSessionAction, deleteAction, deleteSessionAction, publishAction, uploadResourceAction } from "@/app/actions/lms";
import { withUserDb } from "@/lib/supabase/rls-db";

const TABS = [["content", "Course content"], ["sessions", "Live sessions"], ["assignments", "Assignments"], ["learners", "Learners"]] as const;
const Toggle = ({ kind, id, value, slug }: { kind: "course" | "lesson" | "assignment"; id: string; value: boolean; slug: string }) => (
  <form action={publishAction.bind(null, kind, id, !value, slug)}><button className={`rounded-full px-3 py-1 text-[13px] font-semibold ${value ? "bg-green-100 text-green-900" : "bg-amber-100 text-amber-900"}`} title={value ? "Click to unpublish" : "Click to publish"}>{value ? "Published" : "Draft: publish"}</button></form>
);
const Del = ({ kind, id, slug }: { kind: "course" | "module" | "lesson" | "assignment" | "resource"; id: string; slug: string }) => (
  <form action={deleteAction.bind(null, kind, id, slug)}><button className="text-[13px] font-semibold text-red-800 underline" aria-label={`Delete ${kind}`}>Delete</button></form>
);

export default async function Manage({ params, searchParams }: { params: { slug: string }; searchParams: { tab?: string } }) {
  const user = await requireUser(`/teach/${params.slug}`); const slug = params.slug;
  const prog = bySlug(slug);
  if (!prog || !(await withUserDb(user.id, (db) => lms.canTeach(db, user, slug)))) notFound();
  const tab = TABS.some(([k]) => k === searchParams.tab) ? searchParams.tab! : "content";
  return (
    <div className="grid gap-6">
      <div><Link href="/teach" className="text-sm font-semibold text-evin-blue underline">← Teaching</Link><h1 className="mt-2 font-display text-3xl font-extrabold text-evin-blue">{prog.title}</h1></div>
      <nav aria-label="Sections" className="flex flex-wrap gap-2">{TABS.map(([k, l]) => <Link key={k} href={`/teach/${slug}?tab=${k}`} aria-current={tab === k ? "page" : undefined} className={`rounded-full border border-evin-blue px-4 py-2 font-semibold ${tab === k ? "bg-evin-blue text-white" : "bg-white text-evin-blue"}`}>{l}</Link>)}</nav>
      {tab === "content" && <Content slug={slug} />}
      {tab === "sessions" && <Sessions slug={slug} />}
      {tab === "assignments" && <Assignments slug={slug} />}
      {tab === "learners" && <Learners slug={slug} />}
    </div>
  );
}

async function Content({ slug }: { slug: string }) {
  const user = await requireUser(`/teach/${slug}`);
  const outline = await withUserDb(user.id, (db) => lms.getOutline(db, slug, { publishedOnly: false }));
  return (<>
    {outline.length === 0 && <Panel><p className="text-evin-muted">No courses yet. Add the first one below. Everything starts as a draft and is hidden from learners until you publish it.</p></Panel>}
    {outline.map((c) => (
      <Panel key={c.id}>
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-xl font-bold text-evin-blue">{c.title}</h2><div className="flex items-center gap-4"><Toggle kind="course" id={c.id} value={c.published} slug={slug} /><Del kind="course" id={c.id} slug={slug} /></div></div>
        {c.summary && <p className="mt-1 text-evin-muted">{c.summary}</p>}
        {c.modules.map((m) => (
          <div key={m.id} className="mt-5 rounded-xl border border-evin-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-semibold text-evin-ink">{m.title}</h3><Del kind="module" id={m.id} slug={slug} /></div>
            <ul className="mt-3 divide-y divide-evin-line">{m.lessons.map((l) => (
              <li key={l.id} className="py-3"><div className="flex flex-wrap items-center justify-between gap-3"><Link href={`/learn/${slug}/lessons/${l.id}`} className="font-medium text-evin-blue underline">{l.title} <span className="text-sm font-normal text-evin-soft">({l.type})</span></Link><div className="flex items-center gap-4"><Toggle kind="lesson" id={l.id} value={l.published} slug={slug} /><Del kind="lesson" id={l.id} slug={slug} /></div></div>
                <details className="mt-2"><summary className="cursor-pointer text-sm font-semibold text-evin-blue">Attach a file</summary><div className="mt-3 max-w-[420px]"><ActionForm action={uploadResourceAction.bind(null, l.id, slug)} encType="multipart/form-data" cta="Upload" fields={[{ name: "file", label: "File", type: "file", accept: ".pdf,.docx,.xlsx,.pptx,.jpg,.jpeg,.png", hint: "Up to 15 MB." }]} /></div></details></li>))}</ul>
            <details className="mt-3"><summary className="cursor-pointer font-semibold text-evin-blue">+ Add a lesson</summary><div className="mt-4 max-w-[640px]"><ActionForm action={createLessonAction.bind(null, m.id, slug)} cta="Add lesson" fields={[
              { name: "title", label: "Lesson title", required: true },
              { name: "type", label: "Type", type: "select", required: true, options: [{ value: "reading", label: "Reading (text)" }, { value: "video", label: "Video (YouTube or Vimeo link)" }, { value: "document", label: "Document (attach files after adding)" }, { value: "link", label: "External link" }] },
              { name: "body", label: "Text content / description", type: "textarea", rows: 6, hint: "Required for readings. Plain text only." },
              { name: "videoUrl", label: "Video link", hint: "Only for video lessons: a https YouTube or Vimeo link." },
              { name: "linkUrl", label: "External link", hint: "Only for link lessons (https)." },
              { name: "durationMin", label: "Duration (minutes)", type: "number" }]} /></div></details>
          </div>))}
        <details className="mt-4"><summary className="cursor-pointer font-semibold text-evin-blue">+ Add a module</summary><div className="mt-3 max-w-[420px]"><ActionForm action={createModuleAction.bind(null, c.id, slug)} cta="Add module" fields={[{ name: "title", label: "Module title", required: true }]} /></div></details>
      </Panel>))}
    <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Add a course</h2><div className="max-w-[560px]"><ActionForm action={createCourseAction.bind(null, slug)} cta="Add course" fields={[{ name: "title", label: "Course title", required: true }, { name: "summary", label: "Short summary", type: "textarea", rows: 3 }]} /></div></Panel>
  </>);
}

async function Sessions({ slug }: { slug: string }) {
  const user = await requireUser(`/teach/${slug}`);
  const list = await withUserDb(user.id, (db) => lms.sessionsFor(db, [slug], false));
  return (<>
    <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Scheduled sessions</h2>
      {list.length === 0 ? <p className="text-evin-muted">No sessions scheduled.</p> : <ul className="grid gap-3">{list.map((x) => <div key={x.s.id} className="flex items-start gap-3"><div className="flex-1"><SessionItem s={x.s} instructor={x.instructor} /></div><form action={deleteSessionAction.bind(null, x.s.id, slug)}><button className="mt-4 text-[13px] font-semibold text-red-800 underline">Delete</button></form></div>)}</ul>}</Panel>
    <Panel><h2 className="mb-1 font-display text-xl font-bold text-evin-blue">Schedule a live session</h2><p className="mb-4 text-sm text-evin-soft">Create the meeting in Zoom, Google Meet or Microsoft Teams, then paste its link here. Times are East Africa Time. Evin does not host video calls itself.</p>
      <div className="max-w-[640px]"><ActionForm action={createSessionAction.bind(null, slug)} cta="Schedule session" fields={[{ name: "title", label: "Title", required: true }, { name: "description", label: "Description", type: "textarea", rows: 3 }, { name: "startsAt", label: "Starts", type: "datetime-local", required: true }, { name: "endsAt", label: "Ends", type: "datetime-local", required: true }, { name: "url", label: "Meeting link (https)", required: true }]} /></div></Panel>
  </>);
}

async function Assignments({ slug }: { slug: string }) {
  const user = await requireUser(`/teach/${slug}`);
  const list = await withUserDb(user.id, (db) => lms.assignmentsFor(db, slug, { all: true }));
  return (<>
    <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Assignments</h2>
      {list.length === 0 ? <p className="text-evin-muted">No assignments yet.</p> : <ul className="divide-y divide-evin-line">{list.map((a) => (
        <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><Link href={`/teach/${slug}/assignments/${a.id}`} className="font-semibold text-evin-blue underline">{a.title}</Link><div className="text-sm text-evin-soft">{a.dueAt ? `Due ${fmtTime(a.dueAt)}` : "No deadline"} · {a.total} submitted · {a.ungraded} to grade</div></div><div className="flex items-center gap-4"><Toggle kind="assignment" id={a.id} value={a.published} slug={slug} /><Del kind="assignment" id={a.id} slug={slug} /></div></li>))}</ul>}</Panel>
    <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Create an assignment</h2><div className="max-w-[640px]"><ActionForm action={createAssignmentAction.bind(null, slug)} cta="Create assignment" fields={[
      { name: "title", label: "Title", required: true }, { name: "instructions", label: "Instructions", type: "textarea", rows: 6, required: true },
      { name: "dueAt", label: "Deadline (East Africa Time)", type: "datetime-local", hint: "Leave empty for no deadline." }, { name: "maxPoints", label: "Maximum points", type: "number", defaultValue: "100" },
      { name: "allowLate", label: "Accept late submissions (marked as late)", type: "checkbox" }]} /></div></Panel>
  </>);
}

async function Learners({ slug }: { slug: string }) {
  const user = await requireUser(`/teach/${slug}`);
  const rows = await withUserDb(user.id, (db) => lms.learnerProgress(db, slug));
  return (
    <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[640px] text-left text-[15px]"><thead><tr className="bg-evin-tint2 text-evin-blue"><th className="p-3.5">Learner</th><th className="p-3.5">Status</th><th className="p-3.5">Progress</th></tr></thead>
      <tbody>{rows.length === 0 ? <tr><td colSpan={3} className="p-6 text-center text-evin-muted">No enrolled learners yet.</td></tr> : rows.map((r) => <tr key={r.id} className="border-t border-evin-line"><td className="p-3.5"><div className="font-semibold">{r.name}</div><div className="text-sm text-evin-soft">{r.email}</div></td><td className="p-3.5">{r.status}</td><td className="w-[40%] p-3.5"><ProgressBar value={r.pct} /><div className="text-sm text-evin-soft">{r.done} of {r.total} lessons</div></td></tr>)}</tbody></table></Panel>
  );
}
