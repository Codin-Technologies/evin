import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { requirePermission } from "@/lib/session";
import { logoutAction } from "@/app/actions/auth";
import { can } from "@/lib/roles";

export const metadata: Metadata = { robots: { index: false }, title: { default: "Administration", template: "%s | Evin Admin" } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await requirePermission("manageApplications");
  const links = [["/admin", "Overview"], ["/admin/applications", "Applications"], ["/admin/programmes", "Programmes"], ["/admin/enquiries", "Enquiries"], ...(can(user.role, "manageUsers") ? [["/admin/users", "Users"], ["/admin/templates", "Email templates"]] : []), ["/admin/emails", "Email log"], ["/admin/audit", "Audit log"]];
  return (
    <>
      <div className="bg-evin-navy text-white"><div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-3 text-[15px]">
        <nav aria-label="Administration" className="flex flex-wrap gap-5 font-semibold">{links.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}</nav>
        <form action={logoutAction} className="flex items-center gap-3"><span className="text-[#C9D6EE]">{user.fullName} · {user.role.replace("_", " ")}</span><button className="rounded-lg border border-white/60 px-3.5 py-1.5 font-semibold">Sign out</button></form>
      </div></div>
      <div className="bg-evin-tint"><div className="mx-auto max-w-[1200px] px-6 py-10">{children}</div></div>
    </>
  );
}
