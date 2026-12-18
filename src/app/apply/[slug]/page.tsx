import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { bySlug } from "@/lib/programmes";
import { ActionForm } from "@/components/ActionForm";
import { AuthShell, TextLink } from "@/components/Account";
import { applyAction } from "@/app/actions/applications";
import { listForUser, ACTIVE } from "@/lib/services/applications";
import { withUserDb } from "@/lib/supabase/rls-db";

export const metadata: Metadata = { title: "Apply", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Apply({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug);
  if (!p || p.apply.kind !== "application") notFound();
  const user = await requireUser(`/apply/${p.slug}`);
  const existing = (await withUserDb(user.id, (db) => listForUser(db, user.id))).find((a) => a.programmeSlug === p.slug && ACTIVE.includes(a.status));
  if (existing) return <AuthShell title="You have already applied" text={`You have an active application for ${p.title}.`}><TextLink href={`/dashboard/applications/${existing.reference}`}>View your application ({existing.reference})</TextLink></AuthShell>;
  if (!user.emailVerifiedAt) return <AuthShell title="Confirm your email first" text="We need to confirm your email address before you can apply. Check your inbox for the link, or request a new one from your dashboard."><TextLink href="/dashboard">Go to dashboard</TextLink></AuthShell>;
  return (
    <AuthShell title={`Apply: ${p.title}`} text={`Applying as ${user.fullName} (${user.email}). Update your details on your profile page.`}>
      <ActionForm action={applyAction.bind(null, p.slug)} cta="Submit application" fields={p.apply.fields.map((f) => ({ name: f.name, label: f.label, type: f.type, required: f.required, options: f.options }))} />
    </AuthShell>
  );
}
