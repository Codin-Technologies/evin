import Link from "next/link";
import { requireUser } from "@/lib/session";
import { listForUser } from "@/lib/services/applications";
import { withUserDb } from "@/lib/supabase/rls-db";
import { bySlug } from "@/lib/programmes";
import { Panel, StatusBadge, fmt } from "@/components/Account";

export default async function Dashboard() {
  const user = await requireUser("/dashboard");
  const list = await withUserDb(user.id, (db) => listForUser(db, user.id));
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">Welcome, {user.fullName.split(" ")[0]}</h1>
      <Panel>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-2xl font-bold text-evin-blue">My applications</h2><Link href="/programmes" className="font-semibold text-evin-blue underline">Browse programmes</Link></div>
        {list.length === 0 ? <p className="text-evin-muted">You have not applied yet. <Link href="/programmes" className="font-semibold text-evin-blue underline">Explore programmes</Link> and choose Apply.</p> : (
          <ul className="divide-y divide-evin-line">
            {list.map((a) => (
              <li key={a.id}><Link href={`/dashboard/applications/${a.reference}`} className="flex flex-wrap items-center justify-between gap-3 py-4 hover:opacity-80">
                <div><div className="font-display text-lg font-bold text-evin-blue">{bySlug(a.programmeSlug)?.title ?? a.programmeSlug}</div><div className="text-sm text-evin-soft">{a.reference} · Submitted {fmt(a.createdAt)}</div></div>
                <StatusBadge status={a.status} />
              </Link></li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
