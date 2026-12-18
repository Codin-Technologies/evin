import { requirePermission } from "@/lib/session";
import { listAudit } from "@/lib/services/admin";
import { Panel, fmtTime } from "@/components/Account";
import { withUserDb } from "@/lib/supabase/rls-db";

export const metadata = { title: "Audit log" };
export default async function Audit() {
  const user = await requirePermission("manageApplications");
  const rows = await withUserDb(user.id, listAudit);
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">Audit log</h1>
      <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[640px] text-left text-[15px]"><thead><tr className="bg-evin-tint2 text-evin-blue"><th className="p-3.5">When</th><th className="p-3.5">Who</th><th className="p-3.5">Action</th><th className="p-3.5">Item</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id} className="border-t border-evin-line"><td className="p-3.5">{fmtTime(r.createdAt)}</td><td className="p-3.5">{r.actor ?? "System"}</td><td className="p-3.5">{r.action}</td><td className="p-3.5">{r.entity} {r.entityId?.slice(0, 8)}</td></tr>)}</tbody></table></Panel>
    </div>
  );
}
