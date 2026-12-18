import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import { withUserDb } from "@/lib/supabase/rls-db";
import { getApplication } from "@/lib/services/applications";
import { bySlug } from "@/lib/programmes";
import { ActionForm } from "@/components/ActionForm";
import { Dl, Panel, StatusBadge, fmt, fmtTime } from "@/components/Account";
import { replyAction, uploadAction, withdrawAction } from "@/app/actions/applications";

export default async function ApplicationPage({ params, searchParams }: { params: { ref: string }; searchParams: { submitted?: string } }) {
  const user = await requireUser(`/dashboard/applications/${params.ref}`);
  const data = await withUserDb(user.id, (db) => getApplication(db, params.ref, { id: user.id, staff: false }));
  if (!data) notFound();
  const { app, messages, docs } = data;
  const prog = bySlug(app.programmeSlug);
  const labels = Object.fromEntries((prog?.apply.fields ?? []).map((f) => [f.name, f.label]));
  const open = ["submitted", "in_review", "info_requested"].includes(app.status);
  return (
    <div className="grid gap-6">
      <div><Link href="/dashboard" className="text-sm font-semibold text-evin-blue underline">← My dashboard</Link>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-evin-blue">{prog?.title ?? app.programmeSlug}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-evin-soft"><StatusBadge status={app.status} /><span>{app.reference} · Submitted {fmt(app.createdAt)}</span></div></div>
      {searchParams.submitted && <div role="status" className="rounded-xl bg-green-100 p-4 text-green-900">Thank you. Your application has been received. We sent a confirmation to {user.email}.</div>}
      {app.status === "approved" && <div className="rounded-xl bg-green-100 p-4 text-green-900">Your application is approved. Payment and enrolment instructions will follow by email.</div>}
      <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Your application</h2>
        <Dl rows={Object.entries(app.answers).map(([k, v]) => [labels[k] ?? k, v])} /></Panel>
      <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Messages</h2>
        {messages.length === 0 ? <p className="text-evin-muted">No messages yet.</p> : <ul className="grid gap-3">{messages.map((m) => (
          <li key={m.id} className={`rounded-xl p-4 ${m.kind === "from_applicant" ? "bg-evin-tint2" : "bg-evin-tint"}`}><div className="mb-1 text-sm font-semibold text-evin-soft">{m.kind === "from_applicant" ? "You" : "Evin"} · {fmtTime(m.createdAt)}</div><p className="whitespace-pre-wrap">{m.body}</p></li>))}</ul>}
        {app.status === "info_requested" && <div className="mt-5"><ActionForm action={replyAction.bind(null, app.reference)} cta="Send reply" fields={[{ name: "body", label: "Your reply", type: "textarea", required: true }]} /></div>}
      </Panel>
      <Panel><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">Documents</h2>
        {docs.length === 0 ? <p className="mb-4 text-evin-muted">No documents attached.</p> : <ul className="mb-5 grid gap-2">{docs.map((d) => <li key={d.id}><a className="font-semibold text-evin-blue underline" href={`/api/documents/${d.id}`}>{d.filename}</a> <span className="text-sm text-evin-soft">({Math.round(d.size / 1024)} KB)</span></li>)}</ul>}
        {open && <ActionForm action={uploadAction.bind(null, app.reference)} encType="multipart/form-data" cta="Upload document" fields={[{ name: "file", label: "Add a document", type: "file", hint: "PDF, JPG or PNG, up to 5 MB." }]} />}
      </Panel>
      {open && <form action={withdrawAction.bind(null, app.reference)}><button className="text-sm font-semibold text-red-800 underline">Withdraw this application</button></form>}
    </div>
  );
}
