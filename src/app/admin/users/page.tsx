import { ROLES } from "@/db/schema";
import { requirePermission } from "@/lib/session";
import { can } from "@/lib/roles";
import { listUsers } from "@/lib/services/admin";
import { withUserDb } from "@/lib/supabase/rls-db";
import { Panel, fmt } from "@/components/Account";
import { roleAction, userStatusAction } from "@/app/actions/admin";

export const metadata = { title: "Users" };
export default async function AdminUsers({ searchParams }: { searchParams: { q?: string } }) {
  const me = await requirePermission("manageUsers");
  const rows = await withUserDb(me.id, (db) => listUsers(db, searchParams.q?.slice(0, 80)));
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">Users</h1>
      <form className="flex gap-3"><input name="q" defaultValue={searchParams.q ?? ""} placeholder="Search name or email" aria-label="Search users" className="rounded-lg border border-[#B7C3DA] bg-white px-3.5 py-2.5" /><button className="rounded-lg bg-evin-blue px-5 py-2.5 font-semibold text-white">Search</button></form>
      <Panel className="overflow-x-auto p-0"><table className="w-full min-w-[860px] text-left text-[15px]">
        <thead><tr className="bg-evin-tint2 text-evin-blue"><th className="p-3.5">User</th><th className="p-3.5">Role</th><th className="p-3.5">Status</th><th className="p-3.5">Joined</th><th className="p-3.5">Actions</th></tr></thead>
        <tbody>{rows.map((u) => (
          <tr key={u.id} className="border-t border-evin-line align-top"><td className="p-3.5"><div className="font-semibold">{u.fullName}</div><div className="text-sm text-evin-soft">{u.email}{u.verified ? "" : " (unconfirmed)"}</div></td>
            <td className="p-3.5">{can(me.role, "assignRoles") && u.id !== me.id ? (
              <form action={roleAction.bind(null, u.id)} className="flex gap-2"><select name="role" defaultValue={u.role} aria-label={`Role for ${u.fullName}`} className="rounded-lg border border-[#B7C3DA] bg-white px-2 py-1.5">{ROLES.map((r) => <option key={r} value={r}>{r.replace("_", " ")}</option>)}</select><button className="rounded-lg border border-evin-blue px-3 py-1.5 font-semibold text-evin-blue">Save</button></form>
            ) : u.role.replace("_", " ")}</td>
            <td className="p-3.5">{u.status}</td><td className="p-3.5">{fmt(u.createdAt)}</td>
            <td className="p-3.5">{u.id !== me.id && <form action={userStatusAction.bind(null, u.id, u.status === "active" ? "suspended" : "active")}><button className="font-semibold text-evin-blue underline">{u.status === "active" ? "Suspend" : "Reactivate"}</button></form>}</td></tr>))}</tbody>
      </table></Panel>
    </div>
  );
}
