import Link from "next/link";
import type { ReactNode } from "react";
import { logoutAction } from "@/app/actions/auth";
import { isStaff } from "@/lib/roles";
import type { Role } from "@/db/schema";

export function AccountShell({ user, children }: { user: { fullName: string; role: Role }; children: ReactNode }) {
  const teaches = isStaff(user.role) || user.role === "instructor" || user.role === "facilitator";
  return (
    <>
      <div className="border-b border-evin-line bg-white">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-3 px-6 py-3 text-[15px]">
          <nav aria-label="Account" className="flex flex-wrap gap-5 font-semibold text-evin-blue">
            <Link href="/dashboard">My applications</Link><Link href="/learn">My learning</Link>{teaches && <Link href="/teach">Teaching</Link>}<Link href="/dashboard/profile">My profile</Link>{isStaff(user.role) && <Link href="/admin">Administration</Link>}
          </nav>
          <form action={logoutAction} className="flex items-center gap-3"><span className="text-evin-muted">{user.fullName}</span><button className="rounded-lg border border-evin-blue px-3.5 py-1.5 font-semibold text-evin-blue">Sign out</button></form>
        </div>
      </div>
      <div className="bg-evin-tint"><div className="mx-auto max-w-[1100px] px-6 py-10">{children}</div></div>
    </>
  );
}
