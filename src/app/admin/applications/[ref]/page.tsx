import { notFound } from "next/navigation";
import Link from "next/link";
import { requirePermission } from "@/lib/session";
import { TRANSITIONS, STATUS_LABEL, getApplication } from "@/lib/services/applications";
import { bySlug } from "@/lib/programmes";
import { ActionForm } from "@/components/ActionForm";
import { Dl, Panel, StatusBadge, fmt, fmtTime } from "@/components/Account";
import { noteAction, statusAction } from "@/app/actions/admin";
import { enrolFromApplicationAction } from "@/app/actions/lms";
import { isEnrolled } from "@/lib/services/lms";
import { withUserDb } from "@/lib/supabase/rls-db";

export default async function AdminApplication({ params }: { params: { ref: string } }) {
  const user = await requirePermission("manageApplications");
  const result = await withUserDb(user.id, async (db) => {
    const data = await getApplication(db, params.ref, { id: user.id, staff: true });
    if (!data) return null;
    const enrolled = data.app.status === "approved" ? await isEnrolled(db, data.app.userId, data.app.programmeSlug) : false;
    return { data, enrolled };
  });
  if (!result) notFound();
  const { data, enrolled } = result;
  const { app, messages, docs } = data;
  const prog = bySlug(app.programmeSlug);
  const labels = Object.fromEntries((prog?.apply.fields ?? []).map((f) => [f.name, f.label]));
  const next = TRANSITIONS[app.status];
  return (
    <div className="grid gap-6">
      <div><Link href="/admin/applications" className="text-sm font-semibold text-evin-blue underline">← All applications</Link>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-evin-blue">{app.applicantName}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-evin-soft"><StatusBadge status={app.status} /><span>{app.reference} · {prog?.title} · Submitted {fmt(app.createdAt)}</span></div></div>
      <div className="grid gap-6 md:grid-cols-2">
        <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Applicant</h2>
          <Dl rows={[["Name", app.applicantName], ["Email", app.applicantEmail], ["Telephone", app.phone], ["Organisation", app.org], ["Job title", app.jobTitle]]} /></Panel>
        <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Application answers</h2>
          <Dl rows={Object.entries(app.answers).map(([k, v]) => [labels[k] ?? k, v])} /></Panel>
      </div>
      {app.status === "approved" && (
        <Panel><h2 className="mb-2 font-display text-xl font-bold text-evin-blue">Enrolment</h2>
          {enrolled ? <p className="text-green-800">This applicant is enrolled and can see the programme under My learning.</p> : (
            <><p className="mb-3 text-evin-muted">Approved. Enrol the applicant to give access to the learning portal. (Payment checks arrive in a later phase.)</p>
              <form action={enrolFromApplicationAction.bind(null, app.id, app.reference)}><button className="rounded-lg bg-evin-blue px-5 py-2.5 font-semibold text-white">Enrol in programme</button></form></>)}</Panel>)}
      <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Documents</h2>
        {docs.length === 0 ? <p className="text-evin-muted">None attached.</p> : <ul className="grid gap-2">{docs.map((d) => <li key={d.id}><a className="font-semibold text-evin-blue underline" href={`/api/documents/${d.id}`}>{d.filename}</a> <span className="text-sm text-evin-soft">({Math.round(d.size / 1024)} KB, {fmt(d.createdAt)})</span></li>)}</ul>}</Panel>
      <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Messages and notes</h2>
        {messages.length === 0 ? <p className="text-evin-muted">Nothing yet.</p> : <ul className="grid gap-3">{messages.map((m) => (
          <li key={m.id} className={`rounded-xl p-4 ${m.kind === "internal" ? "border border-dashed border-evin-orange bg-amber-50" : m.kind === "from_applicant" ? "bg-evin-tint2" : "bg-evin-tint"}`}>
            <div className="mb-1 text-sm font-semibold text-evin-soft">{m.kind === "internal" ? "Internal note" : m.kind === "from_applicant" ? "Applicant" : "Sent to applicant"} · {m.author} · {fmtTime(m.createdAt)}</div><p className="whitespace-pre-wrap">{m.body}</p></li>))}</ul>}</Panel>
      <div className="grid gap-6 md:grid-cols-2">
        <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Decision</h2>
          {next.length === 0 ? <p className="text-evin-muted">This application is {STATUS_LABEL[app.status].toLowerCase()} and can no longer be changed.</p> :
            <ActionForm action={statusAction.bind(null, app.id, app.reference)} cta="Update and notify applicant" fields={[
              { name: "status", label: "New status", type: "select", required: true, options: next.map((n) => ({ value: n, label: STATUS_LABEL[n] })) },
              { name: "message", label: "Message to the applicant", type: "textarea", hint: "Required when requesting more information. Included in the email." }]} />}
</Panel>
        <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Internal note</h2>
          <ActionForm action={noteAction.bind(null, app.id, app.reference)} cta="Save note" fields={[{ name: "body", label: "Note (not visible to the applicant)", type: "textarea", required: true }]} /></Panel>
      </div>
    </div>
  );
}
