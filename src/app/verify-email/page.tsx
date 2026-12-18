import type { Metadata } from "next";
import { AuthShell, TextLink } from "@/components/Account";
import { ActionForm } from "@/components/ActionForm";
import { resendVerificationAction } from "@/app/actions/auth";
export const metadata: Metadata = { title: "Confirm your email", robots: { index: false } };
export default function Verify({ searchParams }: { searchParams: { error?: string; verified?: string; sent?: string } }) {
  const invalid = searchParams.error === "invalid";
  return (
    <AuthShell
      title={searchParams.verified === "1" ? "Email confirmed" : invalid ? "Verification link unavailable" : "Check your email"}
      text={searchParams.verified === "1"
        ? "Your email address is confirmed. You can now securely access your Evin account."
        : invalid
          ? "This verification link is invalid or has expired. Request a new link and try again."
          : searchParams.sent === "1"
            ? "We have created your account. Open the confirmation link sent to your inbox before signing in."
            : "Open the confirmation link sent to your inbox to verify your email address."}
      foot={<TextLink href="/login">Go to sign in</TextLink>}
    >
      {searchParams.verified !== "1" && (
        <div className="mt-5 border-t border-evin-line pt-5">
          <p className="mb-3 text-sm text-evin-muted">Didn’t receive the email, or has the link expired?</p>
          <ActionForm action={resendVerificationAction} cta="Resend confirmation email" fields={[
            { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
          ]} />
        </div>
      )}
    </AuthShell>
  );
}
