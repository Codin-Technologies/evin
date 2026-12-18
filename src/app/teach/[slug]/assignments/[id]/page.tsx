import { notFound } from "next/navigation";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { assignments } from "@/db/schema";
import { requireUser } from "@/lib/session";
import * as lms from "@/lib/services/lms";
import { withUserDb } from "@/lib/supabase/rls-db";
import { ActionForm } from "@/components/ActionForm";
import { Panel, fmtTime } from "@/components/Account";
import { gradeAction } from "@/app/actions/lms";

export default async function Grade({ params }: { params: { slug: string; id: string } }) {
  const user = await requireUser(`/teach/${params.slug}/assignments/${params.id}`);
  if (!/^[0-9a-f-]{36}$/.test(params.id)) notFound();
  const result = await withUserDb(user.id, async (db) => {
    const [a] = await db.select().from(assignments).where(eq(assignments.id, params.id));
    if (!a || a.programmeSlug !== params.slug || !(await lms.canTeach(db, user, a.programmeSlug))) return null;
    return { a, subs: await lms.listSubmissions(db, a.id) };
  });
  if (!result) notFound();
  const { a, subs } = result;
  return (
    <div className="grid gap-6">
      <div><Link href={`/teach/${params.slug}?tab=assignments`} className="text-sm font-semibold text-evin-blue underline">← Assignments</Link><h1 className="mt-2 font-display text-3xl font-extrabold text-evin-blue">{a.title}</h1><p className="text-evin-soft">{a.dueAt ? `Due ${fmtTime(a.dueAt)}` : "No deadline"} · {a.maxPoints} points · {subs.length} submission{subs.length === 1 ? "" : "s"}</p></div>
      <Panel><div className="whitespace-pre-wrap">{a.instructions}</div></Panel>
      {subs.length === 0 && <Panel><p className="text-evin-muted">No submissions yet.</p></Panel>}
      {subs.map(({ s, name, email }) => (
        <Panel key={s.id}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><div className="font-display text-lg font-bold text-evin-blue">{name}</div><div className="text-sm text-evin-soft">{email} · Submitted {fmtTime(s.submittedAt)}{s.late && <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-red-800">Late</span>}</div></div><span className={`rounded-full px-3 py-1 text-[13px] font-semibold ${s.gradedAt ? "bg-green-100 text-green-900" : "bg-amber-100 text-amber-900"}`}>{s.gradedAt ? `Graded ${s.points}/${a.maxPoints}` : "Needs grading"}</span></div>
          {s.body && <p className="mb-3 whitespace-pre-wrap rounded-xl bg-evin-tint p-4">{s.body}</p>}
          {s.storedName && <p className="mb-4"><a href={`/api/submissions/${s.id}`} className="font-semibold text-evin-blue underline">{s.filename}</a></p>}
          <div className="max-w-[560px]"><ActionForm action={gradeAction.bind(null, s.id, params.slug, a.id)} cta={s.gradedAt ? "Update grade" : "Save grade"} fields={[{ name: "points", label: `Points (0 to ${a.maxPoints})`, type: "number", required: true, defaultValue: s.points?.toString() ?? "" }, { name: "feedback", label: "Feedback for the learner", type: "textarea", rows: 4, defaultValue: s.feedback ?? "" }]} /></div>
        </Panel>))}
    </div>
  );
}
