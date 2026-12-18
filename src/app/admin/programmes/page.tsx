import Link from "next/link";
import { requirePermission } from "@/lib/session";
import { PROGRAMMES } from "@/lib/programmes";
import * as lms from "@/lib/services/lms";
import { Panel } from "@/components/Account";
import { withUserDb } from "@/lib/supabase/rls-db";

export const metadata = { title: "Programmes" };
export default async function AdminProgrammes() {
  const user = await requirePermission("manageApplications");
  const rows = await withUserDb(user.id, async (db) => Promise.all(PROGRAMMES.map(async (p) => ({ p, n: (await lms.listEnrolments(db, p.slug)).length, staff: (await lms.listStaff(db, p.slug)).length }))));
  return (
    <div className="grid gap-6"><h1 className="font-display text-3xl font-extrabold text-evin-blue">Programmes</h1>
      <div className="grid gap-5 md:grid-cols-2">{rows.map(({ p, n, staff }) => (
        <Panel key={p.slug}><h2 className="font-display text-xl font-bold text-evin-blue">{p.title}</h2><p className="my-2 text-evin-muted">{n} enrolled · {staff} teaching staff</p>
          <div className="flex gap-3"><Link href={`/admin/programmes/${p.slug}`} className="rounded-lg bg-evin-blue px-5 py-2.5 font-semibold text-white">Manage people</Link><Link href={`/teach/${p.slug}`} className="rounded-lg border border-evin-blue px-5 py-2.5 font-semibold text-evin-blue">Course content</Link></div></Panel>))}</div></div>
  );
}
