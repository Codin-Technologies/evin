import { redirect } from "next/navigation";
import { can, type Permission } from "@/lib/roles";
import { ROLES, type Role } from "@/db/schema";
import { createClient } from "@/lib/supabase/server";

export async function currentUser() {
  const supabase = createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError && userError.name !== "AuthSessionMissingError") throw userError;
  if (!user) return null;
  if (!user.email_confirmed_at) return null;

  const { data: profile, error: profileError } = await supabase
    .from("users")
    .select("full_name, phone, role, status")
    .eq("id", user.id)
    .maybeSingle();
  if (profileError) throw profileError;
  if (!profile || profile.status !== "active" || !ROLES.includes(profile.role as Role)) return null;

  return {
    id: user.id,
    email: user.email ?? "",
    fullName: String(profile.full_name ?? user.user_metadata.full_name ?? ""),
    phone: profile.phone ? String(profile.phone) : null,
    role: profile.role as Role,
    status: profile.status as "active" | "suspended",
    emailVerifiedAt: user.email_confirmed_at ? new Date(user.email_confirmed_at) : null,
    createdAt: user.created_at ? new Date(user.created_at) : new Date(),
  };
}
export function safeNext(n: string | null | undefined, fallback = "/dashboard") {
  return n && n.startsWith("/") && !n.startsWith("//") && !n.includes("\\") ? n : fallback;
}
export async function requireUser(next = "/dashboard") {
  const u = await currentUser();
  if (!u) redirect(`/login?next=${encodeURIComponent(safeNext(next))}`);
  return u;
}
export async function requirePermission(p: Permission) {
  const u = await requireUser("/admin");
  if (!can(u.role, p)) redirect("/dashboard");
  return u;
}
