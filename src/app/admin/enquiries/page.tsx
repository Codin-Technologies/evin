import { requirePermission } from "@/lib/session";
import { listEnquiries } from "@/lib/services/admin";
import { Panel, fmtTime } from "@/components/Account";
import { enquiryHandledAction } from "@/app/actions/admin";
import { withUserDb } from "@/lib/supabase/rls-db";

export const metadata = { title: "Enquiries" };
export default async function Enquiries() {
  const user = await requirePermission("viewEnquiries");
  const rows = await withUserDb(user.id, listEnquiries);
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">Website enquiries</h1>
      {rows.length === 0 ? <Panel><p className="text-evin-muted">No enquiries yet.</p></Panel> : rows.map((e) => (
        <Panel key={e.id}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><div><span className="font-display text-lg font-bold text-evin-blue">{e.kind}</span>{e.programmeSlug && <span className="text-evin-soft"> · {e.programmeSlug}</span>}<div className="text-sm text-evin-soft">{e.reference} · {fmtTime(e.createdAt)}</div></div>
            {e.status === "new" ? <form action={enquiryHandledAction.bind(null, e.id)}><button className="rounded-lg border border-evin-blue px-3.5 py-1.5 font-semibold text-evin-blue">Mark handled</button></form> : <span className="text-sm font-semibold text-green-800">Handled</span>}</div>
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[180px_1fr]">{Object.entries(e.data).map(([k, v]) => <div key={k} className="contents"><dt className="text-sm font-semibold text-evin-soft">{k}</dt><dd className="whitespace-pre-wrap">{v}</dd></div>)}</dl>
        </Panel>))}
    </div>
  );
}
