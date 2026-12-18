import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import * as lms from "@/lib/services/lms";
import { withUserDb } from "@/lib/supabase/rls-db";
import { bySlug } from "@/lib/programmes";
import { Panel, ProgressBar, SessionItem, fmtTime } from "@/components/Account";

const icon = { video: "▶", document: "▤", reading: "☰", link: "↗" } as const;
export default async function ProgrammeLearning({ params }: { params: { slug: string } }) {
  const prog = bySlug(params.slug); if (!prog) notFound();
  const user = await requireUser(`/learn/${params.slug}`);
  const { outline, p, next, sessions, tasks } = await withUserDb(user.id, async (db) => {
    const teacher = await lms.canTeach(db, user, params.slug);
    if (!teacher && !(await lms.isEnrolled(db, user.id, params.slug))) return null;
    const [outline, p, next, sessions, tasks] = await Promise.all([lms.getOutline(db, params.slug, { publishedOnly: true, userId: user.id }), lms.progressFor(db, user.id, params.slug), lms.continueTarget(db, user.id, params.slug), lms.sessionsFor(db, [params.slug]), lms.assignmentsFor(db, params.slug, { userId: user.id })]);
    return { outline, p, next, sessions, tasks };
  }) ?? notFound();
  return (
    <div className="grid gap-6">
      <div><Link href="/learn" className="text-sm font-semibold text-evin-blue underline">← My learning</Link><h1 className="mt-2 font-display text-3xl font-extrabold text-evin-blue">{prog.title}</h1></div>
      <Panel><ProgressBar value={p.pct} /><div className="mt-3 flex flex-wrap items-center justify-between gap-3"><span className="text-evin-soft">{p.done} of {p.total} lessons complete</span>{next && <Link href={`/learn/${params.slug}/lessons/${next}`} className="rounded-lg bg-evin-blue px-5 py-2.5 font-semibold text-white">{p.done ? "Continue learning" : "Start learning"}</Link>}</div></Panel>
      {outline.length === 0 ? <Panel><p className="text-evin-muted">Course content will appear here when your instructors publish it.</p></Panel> : outline.map((c) => (
        <Panel key={c.id}><h2 className="font-display text-xl font-bold text-evin-blue">{c.title}</h2>{c.summary && <p className="mt-1 text-evin-muted">{c.summary}</p>}
          {c.modules.map((m) => (<div key={m.id} className="mt-5"><h3 className="mb-2 text-sm font-semibold uppercase tracking-[.1em] text-evin-soft">{m.title}</h3>
            <ul className="divide-y divide-evin-line rounded-xl border border-evin-line">{m.lessons.length === 0 && <li className="p-3.5 text-evin-soft">No lessons yet.</li>}{m.lessons.map((l) => (
              <li key={l.id}><Link href={`/learn/${params.slug}/lessons/${l.id}`} className="flex items-center gap-3 p-3.5 hover:bg-evin-tint"><span aria-hidden className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${l.done ? "bg-evin-orange text-evin-navy" : "bg-evin-tint2 text-evin-blue"}`}>{l.done ? "✓" : icon[l.type]}</span><span className="flex-1 font-medium">{l.title}</span><span className="text-sm text-evin-soft">{l.durationMin ? `${l.durationMin} min` : l.type}</span></Link></li>))}</ul></div>))}</Panel>))}
      {sessions.length > 0 && <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Live sessions</h2><ul className="grid gap-3">{sessions.map((x) => <SessionItem key={x.s.id} s={x.s} instructor={x.instructor} />)}</ul></Panel>}
      {tasks.length > 0 && <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Assignments</h2><ul className="divide-y divide-evin-line">{tasks.map((a) => (
        <li key={a.id}><Link href={`/learn/${params.slug}/assignments/${a.id}`} className="flex flex-wrap items-center justify-between gap-2 py-3 hover:opacity-80"><span className="font-semibold">{a.title}</span><span className="text-sm text-evin-soft">{a.sub?.gradedAt ? `Graded: ${a.sub.points}/${a.maxPoints}` : a.sub ? "Submitted" : a.dueAt ? `Due ${fmtTime(a.dueAt)}` : "No deadline"}</span></Link></li>))}</ul></Panel>}
    </div>
  );
}
