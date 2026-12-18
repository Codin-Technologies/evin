import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireUser } from "@/lib/session";
import { AccountShell } from "@/components/AccountShell";

export const metadata: Metadata = { robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await requireUser("/dashboard");
  return <AccountShell user={user}>{children}</AccountShell>;
}
