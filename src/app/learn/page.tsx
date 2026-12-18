import Link from "next/link";
import { requireUser } from "@/lib/session";
import * as lms from "@/lib/services/lms";
import { withUserDb } from "@/lib/supabase/rls-db";
import { bySlug } from "@/lib/programmes";
import { Panel, ProgressBar, SessionItem, fmtTime } from "@/components/Account";

export const metadata = { title: "My learning" };
export default async function Learn() {
  const user = await requireUser("/learn");
  const { mine, cards, sessions, due } = await withUserDb(user.id, async (db) => {
    const mine = (await lms.myEnrolments(db, user.id)).filter((e) => e.status !== "suspended");
    const slugs = mine.map((e) => e.slug);
    const cards = await Promise.all(mine.map(async (e) => ({ e, p: await lms.progressFor(db, user.id, e.slug), next: await lms.continueTarget(db, user.id, e.slug) })));
    const sessions = (await lms.sessionsFor(db, slugs)).slice(0, 5);
    const due = (await Promise.all(slugs.map((slug) => lms.assignmentsFor(db, slug, { userId: user.id })))).flat().filter((a) => !a.sub).sort((a, b) => +(a.dueAt ?? 9e15) - +(b.dueAt ?? 9e15)).slice(0, 5);
    return { mine, cards, sessions, due };
  });
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">My learning</h1>
      {cards.length === 0 ? <Panel><p className="text-evin-muted">You are not enrolled in a programme yet. When your application is approved and your place is confirmed, your programme will appear here. <Link href="/dashboard" className="font-semibold text-evin-blue underline">View my applications</Link></p></Panel> : (
        <div className="grid gap-5 md:grid-cols-2">{cards.map(({ e, p, next }) => (
          <Panel key={e.id}><div className="text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">{e.status === "completed" ? "Completed" : "In progress"}</div>
            <h2 className="mb-3 mt-1 font-display text-xl font-bold text-evin-blue">{bySlug(e.slug)?.title ?? e.slug}</h2>
            <ProgressBar value={p.pct} /><p className="mb-4 mt-1 text-sm text-evin-soft">{p.done} of {p.total} lessons complete</p>
            <div className="flex flex-wrap gap-3">{next && <Link href={`/learn/${e.slug}/lessons/${next}`} className="rounded-lg bg-evin-blue px-5 py-2.5 font-semibold text-white">{p.done ? "Continue learning" : "Start learning"}</Link>}<Link href={`/learn/${e.slug}`} className="rounded-lg border border-evin-blue px-5 py-2.5 font-semibold text-evin-blue">Course outline</Link></div></Panel>))}</div>)}
      {sessions.length > 0 && <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Upcoming live sessions</h2><ul className="grid gap-3">{sessions.map((x) => <SessionItem key={x.s.id} s={x.s} instructor={x.instructor} />)}</ul></Panel>}
      {due.length > 0 && <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Assignments to do</h2><ul className="divide-y divide-evin-line">{due.map((a) => (
        <li key={a.id}><Link href={`/learn/${a.programmeSlug}/assignments/${a.id}`} className="flex flex-wrap justify-between gap-2 py-3 hover:opacity-80"><span className="font-semibold">{a.title}</span><span className="text-sm text-evin-soft">{a.dueAt ? `Due ${fmtTime(a.dueAt)}` : "No deadline"}</span></Link></li>))}</ul></Panel>}
    </div>
  );
}
