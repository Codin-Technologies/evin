import Link from "next/link";
import { APP_STATUSES } from "@/db/schema";
import { listForStaff, STATUS_LABEL } from "@/lib/services/applications";
import { PROGRAMMES, bySlug } from "@/lib/programmes";
import { Panel, StatusBadge, fmt } from "@/components/Account";
import { requirePermission } from "@/lib/session";
import { withUserDb } from "@/lib/supabase/rls-db";

export const metadata = { title: "Applications" };
const ctl = "rounded-lg border border-[#B7C3DA] bg-white px-3.5 py-2.5 text-[15px]";

export default async function AdminApplications({ searchParams }: { searchParams: { programme?: string; status?: string; q?: string } }) {
  const user = await requirePermission("manageApplications");
  const f = { programme: searchParams.programme || undefined, status: APP_STATUSES.includes(searchParams.status as never) ? searchParams.status : undefined, q: searchParams.q?.slice(0, 80) || undefined };
  const rows = await withUserDb(user.id, (db) => listForStaff(db, f));
  const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v) as [string, string][]).toString();
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-display text-3xl font-extrabold text-evin-blue">Applications</h1><a href={`/api/admin/applications.csv?${qs}`} className="rounded-lg border border-evin-blue px-4 py-2 font-semibold text-evin-blue">Export CSV</a></div>
      <form className="flex flex-wrap gap-3" aria-label="Filter applications">
        <select name="programme" defaultValue={f.programme ?? ""} aria-label="Programme" className={ctl}><option value="">All programmes</option>{PROGRAMMES.filter((p) => p.apply.kind === "application").map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}</select>
        <select name="status" defaultValue={f.status ?? ""} aria-label="Status" className={ctl}><option value="">All statuses</option>{APP_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select>
        <input name="q" defaultValue={f.q ?? ""} placeholder="Name, email or reference" aria-label="Search" className={ctl} />
        <button className="rounded-lg bg-evin-blue px-5 py-2.5 font-semibold text-white">Filter</button>
      </form>
      <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[720px] text-left text-[15px]">
        <thead><tr className="bg-evin-tint2 text-evin-blue"><th className="p-3.5">Reference</th><th className="p-3.5">Applicant</th><th className="p-3.5">Programme</th><th className="p-3.5">Status</th><th className="p-3.5">Submitted</th></tr></thead>
        <tbody>{rows.length === 0 ? <tr><td colSpan={5} className="p-6 text-center text-evin-muted">No applications match.</td></tr> : rows.map((a) => (
          <tr key={a.id} className="border-t border-evin-line"><td className="p-3.5"><Link className="font-semibold text-evin-blue underline" href={`/admin/applications/${a.reference}`}>{a.reference}</Link></td>
            <td className="p-3.5">{a.applicantName}<div className="text-sm text-evin-soft">{a.applicantEmail}</div></td><td className="p-3.5">{bySlug(a.programmeSlug)?.title}</td><td className="p-3.5"><StatusBadge status={a.status} /></td><td className="p-3.5">{fmt(a.createdAt)}</td></tr>))}</tbody>
      </table></Panel>
    </div>
  );
}
