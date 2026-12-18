import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import * as lms from "@/lib/services/lms";
import { PROGRAMMES } from "@/lib/programmes";
import { isStaff } from "@/lib/roles";
import { Panel, SessionItem } from "@/components/Account";
import { withUserDb } from "@/lib/supabase/rls-db";

export const metadata = { title: "Teaching" };
export default async function Teach() {
  const user = await requireUser("/teach");
  if (!isStaff(user.role) && user.role !== "instructor" && user.role !== "facilitator") notFound();
  const { rows, sessions } = await withUserDb(user.id, async (db) => {
    const slugs = isStaff(user.role) ? PROGRAMMES.map((p) => p.slug) : await lms.programmesTaughtBy(db, user);
    const rows = await Promise.all(slugs.map(async (slug) => { const a = await lms.assignmentsFor(db, slug, { all: true }); return { slug, ungraded: a.reduce((n, x) => n + x.ungraded, 0), learners: (await lms.listEnrolments(db, slug)).length }; }));
    return { rows, sessions: (await lms.sessionsFor(db, slugs)).slice(0, 6) };
  });
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">Teaching</h1>
      {rows.length === 0 ? <Panel><p className="text-evin-muted">You have not been assigned to a programme yet. Ask an Evin administrator to add you.</p></Panel> :
        <div className="grid gap-5 md:grid-cols-2">{rows.map((r) => (
          <Panel key={r.slug}><h2 className="font-display text-xl font-bold text-evin-blue">{PROGRAMMES.find((p) => p.slug === r.slug)?.title}</h2>
            <p className="my-3 text-evin-muted">{r.learners} enrolled learner{r.learners === 1 ? "" : "s"} · <strong className={r.ungraded ? "text-evin-amber" : ""}>{r.ungraded} submission{r.ungraded === 1 ? "" : "s"} to grade</strong></p>
            <Link href={`/teach/${r.slug}`} className="inline-block rounded-lg bg-evin-blue px-5 py-2.5 font-semibold text-white">Manage programme</Link></Panel>))}</div>}
      {sessions.length > 0 && <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Upcoming live sessions</h2><ul className="grid gap-3">{sessions.map((x) => <SessionItem key={x.s.id} s={x.s} instructor={x.instructor} />)}</ul></Panel>}
    </div>
  );
}
