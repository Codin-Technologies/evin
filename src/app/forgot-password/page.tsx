import type { Metadata } from "next";
import { ActionForm } from "@/components/ActionForm";
import { AuthShell, TextLink } from "@/components/Account";
import { forgotAction } from "@/app/actions/auth";
export const metadata: Metadata = { title: "Forgot password", robots: { index: false } };
export default function Forgot() {
  return (
    <AuthShell title="Reset your password" text="Enter your email and we will send you a reset link." foot={<TextLink href="/login">Back to sign in</TextLink>}>
      <ActionForm action={forgotAction} cta="Send reset link" fields={[{ name: "email", label: "Email", type: "email", required: true, autoComplete: "email" }]} />
    </AuthShell>
  );
}
