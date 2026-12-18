import type { Metadata } from "next";
import { ActionForm } from "@/components/ActionForm";
import { AuthShell } from "@/components/Account";
import { resetAction } from "@/app/actions/auth";
export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };
export default function Reset({ searchParams }: { searchParams: { token?: string; error?: string } }) {
  return (
    <AuthShell title={searchParams.error === "invalid" ? "Reset link unavailable" : "Choose a new password"} text={searchParams.error === "invalid" ? "This reset link is invalid or has expired. Request a new reset email." : undefined}>
      <ActionForm action={resetAction} cta="Change password" hidden={{ token: searchParams.token ?? "" }} fields={[
        { name: "password", label: "New password", type: "password", required: true, autoComplete: "new-password", hint: "At least 10 characters, with letters and a number." },
        { name: "confirm", label: "Confirm new password", type: "password", required: true, autoComplete: "new-password" }]} />
    </AuthShell>
  );
}
