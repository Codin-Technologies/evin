import { notFound } from "next/navigation";
import Link from "next/link";
import { requirePermission } from "@/lib/session";
import { bySlug } from "@/lib/programmes";
import * as lms from "@/lib/services/lms";
import { ActionForm } from "@/components/ActionForm";
import { Panel, fmt } from "@/components/Account";
import { assignStaffAction, enrolAction, enrolmentStatusAction, removeStaffAction } from "@/app/actions/lms";
import { withUserDb } from "@/lib/supabase/rls-db";

export default async function ProgrammePeople({ params }: { params: { slug: string } }) {
  const user = await requirePermission("manageApplications");
  const p = bySlug(params.slug); if (!p) notFound();
  const [staff, people] = await withUserDb(user.id, (db) => Promise.all([lms.listStaff(db, params.slug), lms.listEnrolments(db, params.slug)]));
  const link = "font-semibold text-evin-blue underline";
  return (
    <div className="grid gap-6">
      <div><Link href="/admin/programmes" className="text-sm font-semibold text-evin-blue underline">← Programmes</Link><h1 className="mt-2 font-display text-3xl font-extrabold text-evin-blue">{p.title}</h1></div>
      <div className="grid gap-6 md:grid-cols-2">
        <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Teaching staff</h2>
          {staff.length === 0 ? <p className="mb-4 text-evin-muted">No instructors assigned.</p> : <ul className="mb-4 divide-y divide-evin-line">{staff.map((s) => <li key={s.id} className="flex items-center justify-between gap-3 py-2.5"><span><span className="font-semibold">{s.name}</span> <span className="text-sm text-evin-soft">{s.email} · {s.role}</span></span><form action={removeStaffAction.bind(null, params.slug, s.id)}><button className="text-[13px] font-semibold text-red-800 underline">Remove</button></form></li>)}</ul>}
          <ActionForm action={assignStaffAction.bind(null, params.slug)} cta="Add staff member" fields={[{ name: "email", label: "Email of an instructor or facilitator", type: "email", required: true, hint: "Set their role on the Users page first." }]} /></Panel>
        <Panel><h2 className="mb-3 font-display text-xl font-bold text-evin-blue">Enrol a learner</h2><p className="mb-4 text-sm text-evin-soft">Approved applicants can also be enrolled from their application page. Payment checks arrive in a later phase.</p>
          <ActionForm action={enrolAction.bind(null, params.slug)} cta="Enrol learner" fields={[{ name: "email", label: "Learner's account email", type: "email", required: true }]} /></Panel>
      </div>
      <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[640px] text-left text-[15px]"><thead><tr className="bg-evin-tint2 text-evin-blue"><th className="p-3.5">Learner</th><th className="p-3.5">Status</th><th className="p-3.5">Enrolled</th><th className="p-3.5">Change</th></tr></thead>
        <tbody>{people.length === 0 ? <tr><td colSpan={4} className="p-6 text-center text-evin-muted">No learners enrolled.</td></tr> : people.map((e) => (
          <tr key={e.id} className="border-t border-evin-line"><td className="p-3.5"><div className="font-semibold">{e.name}</div><div className="text-sm text-evin-soft">{e.email}</div></td><td className="p-3.5">{e.status}</td><td className="p-3.5">{fmt(e.createdAt)}</td>
            <td className="flex gap-4 p-3.5">{(["active", "completed", "suspended"] as const).filter((s) => s !== e.status).map((s) => <form key={s} action={enrolmentStatusAction.bind(null, e.id, params.slug, s)}><button className={link}>{s === "active" ? "Reactivate" : s === "completed" ? "Mark completed" : "Suspend"}</button></form>)}</td></tr>))}</tbody></table></Panel>
    </div>
  );
}
