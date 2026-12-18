import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import * as lms from "@/lib/services/lms";
import { withUserDb } from "@/lib/supabase/rls-db";
import { ActionForm } from "@/components/ActionForm";
import { Panel, fmtTime } from "@/components/Account";
import { submitAssignmentAction } from "@/app/actions/lms";

export default async function AssignmentPage({ params }: { params: { slug: string; id: string } }) {
  const user = await requireUser(`/learn/${params.slug}/assignments/${params.id}`);
  if (!/^[0-9a-f-]{36}$/.test(params.id)) notFound();
  const open = await withUserDb(user.id, (db) => lms.openAssignment(db, user, params.id));
  if (!open || open.a.programmeSlug !== params.slug) notFound();
  const { a, sub } = open; const closed = !!a.dueAt && new Date() > a.dueAt && !a.allowLate;
  return (
    <div className="grid max-w-[820px] gap-6">
      <div><Link href={`/learn/${params.slug}`} className="text-sm font-semibold text-evin-blue underline">← Back to the programme</Link><h1 className="mt-2 font-display text-3xl font-extrabold text-evin-blue">{a.title}</h1>
        <p className="mt-1 text-evin-soft">{a.dueAt ? `Due ${fmtTime(a.dueAt)}${a.allowLate ? " (late work accepted)" : ""}` : "No deadline"} · {a.maxPoints} points</p></div>
      <Panel><h2 className="mb-2 font-display text-lg font-bold text-evin-blue">Instructions</h2><div className="whitespace-pre-wrap leading-relaxed">{a.instructions}</div></Panel>
      {sub?.gradedAt && <Panel><h2 className="mb-2 font-display text-lg font-bold text-evin-blue">Your grade: {sub.points} / {a.maxPoints}</h2>{sub.feedback ? <p className="whitespace-pre-wrap">{sub.feedback}</p> : <p className="text-evin-soft">No written feedback.</p>}</Panel>}
      {sub && <Panel><h2 className="mb-2 font-display text-lg font-bold text-evin-blue">Your submission</h2><p className="mb-2 text-sm text-evin-soft">Submitted {fmtTime(sub.submittedAt)}{sub.late ? " (late)" : ""}</p>{sub.body && <p className="whitespace-pre-wrap">{sub.body}</p>}{sub.storedName && <p className="mt-2"><a className="font-semibold text-evin-blue underline" href={`/api/submissions/${sub.id}`}>{sub.filename}</a></p>}</Panel>}
      {open.teacher ? <p className="rounded-xl bg-amber-100 p-4 text-amber-900">Instructor preview. Grading is on the <Link className="underline" href={`/teach/${params.slug}/assignments/${a.id}`}>teaching page</Link>.</p>
        : sub?.gradedAt ? null : closed ? <p className="rounded-xl bg-red-50 p-4 text-red-800">The deadline has passed, so submissions are closed.</p> : (
          <Panel><h2 className="mb-4 font-display text-lg font-bold text-evin-blue">{sub ? "Update your submission" : "Submit your work"}</h2>
            <ActionForm action={submitAssignmentAction.bind(null, a.id, params.slug)} encType="multipart/form-data" cta={sub ? "Resubmit" : "Submit"} fields={[{ name: "body", label: "Your answer", type: "textarea", rows: 8, defaultValue: sub?.body ?? "" }, { name: "file", label: "Attach a file (optional)", type: "file", accept: ".pdf,.docx,.xlsx,.pptx,.jpg,.jpeg,.png", hint: "PDF, Word, Excel, PowerPoint, JPG or PNG, up to 5 MB. You can resubmit until it is graded." }]} /></Panel>)}
    </div>
  );
}
