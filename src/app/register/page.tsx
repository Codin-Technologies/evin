import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ActionForm } from "@/components/ActionForm";
import { AuthShell, TextLink } from "@/components/Account";
import { registerAction } from "@/app/actions/auth";
import { currentUser, safeNext } from "@/lib/session";

export const metadata: Metadata = { title: "Create an account", robots: { index: false } };

export default async function Register({ searchParams }: { searchParams: { next?: string } }) {
  if (await currentUser()) redirect(safeNext(searchParams.next));
  const next = safeNext(searchParams.next, "");
  return (
    <AuthShell title="Create your account" text="One account for applications and learning at Evin." foot={<>Already registered? <TextLink href="/login">Sign in</TextLink></>}>
      <ActionForm action={registerAction} cta="Create account" hidden={{ next }} fields={[
        { name: "fullName", label: "Full name", required: true, autoComplete: "name" },
        { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
        { name: "phone", label: "Telephone", type: "tel", autoComplete: "tel" },
        { name: "password", label: "Password", type: "password", required: true, autoComplete: "new-password", hint: "At least 10 characters, with letters and a number." },
        { name: "confirm", label: "Confirm password", type: "password", required: true, autoComplete: "new-password" }]} />
    </AuthShell>
  );
}
