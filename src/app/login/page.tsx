import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/ActionForm";
import { AuthShell, TextLink } from "@/components/Account";
import { loginAction } from "@/app/actions/auth";
import { currentUser, safeNext } from "@/lib/session";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: { next?: string; reset?: string } }) {
  const u = await currentUser();
  if (u) redirect(safeNext(searchParams.next));
  const next = safeNext(searchParams.next, "");
  return (
    <AuthShell title="Sign in" text={searchParams.reset ? "Your password has been changed. Please sign in." : "Access your applications and learning."}
      foot={<>New to Evin? <TextLink href={`/register${next ? `?next=${encodeURIComponent(next)}` : ""}`}>Create an account</TextLink></>}>
      <ActionForm action={loginAction} cta="Sign in" hidden={{ next }} fields={[
        { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
        { name: "password", label: "Password", type: "password", required: true, autoComplete: "current-password" }]} />
      <p className="mt-4 text-sm"><TextLink href="/forgot-password">Forgot your password?</TextLink></p>
    </AuthShell>
  );
}
