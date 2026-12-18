import { requirePermission } from "@/lib/session";
import { listOutbox } from "@/lib/services/admin";
import { Panel, fmtTime } from "@/components/Account";
import { withUserDb } from "@/lib/supabase/rls-db";

export const metadata = { title: "Email log" };
export default async function Emails() {
  const user = await requirePermission("manageApplications");
  const rows = await withUserDb(user.id, listOutbox);
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">Email log</h1>
      {!process.env.SMTP_HOST && <p className="rounded-xl bg-amber-100 p-4 text-amber-900">Application notifications are recorded but not delivered until SMTP is configured. Supabase Auth verification and recovery emails use the separate Supabase Auth email provider.</p>}
      <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[720px] text-left text-[15px]"><thead><tr className="bg-evin-tint2 text-evin-blue"><th className="p-3.5">When</th><th className="p-3.5">To</th><th className="p-3.5">Subject</th><th className="p-3.5">Status</th></tr></thead>
        <tbody>{rows.map((m) => <tr key={m.id} className="border-t border-evin-line"><td className="p-3.5">{fmtTime(m.createdAt)}</td><td className="p-3.5">{m.to}</td><td className="p-3.5">{m.subject}</td><td className="p-3.5">{m.status}{m.error && <div className="text-sm text-red-700">{m.error}</div>}</td></tr>)}</tbody></table></Panel>
    </div>
  );
}
