import Link from "next/link";
import { requirePermission } from "@/lib/session";
import { withUserDb } from "@/lib/supabase/rls-db";
import { listForStaff, stats } from "@/lib/services/applications";
import { bySlug } from "@/lib/programmes";
import { Panel, StatusBadge, fmt } from "@/components/Account";

export default async function AdminHome() {
  const user = await requirePermission("manageApplications");
  const [s, recent] = await withUserDb(user.id, (db) => Promise.all([stats(db), listForStaff(db, {})]));
  const cards: [string, number][] = [["Registered users", s.users], ["Applications", s.total], ["Awaiting decision", s.pending], ["Approved", s.approved], ["Not successful", s.rejected], ["Programmes", s.programmes]];
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">{cards.map(([l, n]) => <div key={l} className="rounded-xl border border-evin-line border-l-[5px] border-l-evin-orange bg-white p-5"><div className="text-sm font-semibold text-evin-soft">{l}</div><div className="font-display text-4xl font-extrabold text-evin-blue">{n}</div></div>)}</div>
      <Panel><div className="mb-3 flex items-center justify-between"><h2 className="font-display text-xl font-bold text-evin-blue">Latest applications</h2><Link href="/admin/applications" className="font-semibold text-evin-blue underline">View all</Link></div>
        {recent.length === 0 ? <p className="text-evin-muted">No applications yet.</p> : <ul className="divide-y divide-evin-line">{recent.slice(0, 6).map((a) => (
          <li key={a.id}><Link href={`/admin/applications/${a.reference}`} className="flex flex-wrap items-center justify-between gap-3 py-3 hover:opacity-80"><div><div className="font-semibold">{a.applicantName}</div><div className="text-sm text-evin-soft">{bySlug(a.programmeSlug)?.title} · {a.reference} · {fmt(a.createdAt)}</div></div><StatusBadge status={a.status} /></Link></li>))}</ul>}
      </Panel>
    </div>
  );
}
