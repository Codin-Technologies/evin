import { eq } from "drizzle-orm";
import { profiles } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { withUserDb } from "@/lib/supabase/rls-db";
import { ActionForm } from "@/components/ActionForm";
import { Panel } from "@/components/Account";
import { profileAction } from "@/app/actions/auth";

export default async function Profile() {
  const user = await requireUser("/dashboard/profile");
  const [p] = await withUserDb(user.id, (db) => db.select().from(profiles).where(eq(profiles.userId, user.id)));
  return (
    <div className="grid max-w-[640px] gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">My profile</h1>
      <Panel>
        <p className="mb-5 text-evin-muted">Signed in as <strong>{user.email}</strong>{user.emailVerifiedAt ? " (confirmed)" : " (not yet confirmed)"}.</p>
        <ActionForm action={profileAction} cta="Save profile" fields={[
          { name: "fullName", label: "Full name", required: true, defaultValue: user.fullName }, { name: "phone", label: "Telephone", type: "tel", defaultValue: user.phone ?? "" },
          { name: "country", label: "Country", defaultValue: p?.country ?? "" }, { name: "organisation", label: "Organisation", defaultValue: p?.organisation ?? "" },
          { name: "jobTitle", label: "Job title", defaultValue: p?.jobTitle ?? "" }, { name: "education", label: "Educational background", defaultValue: p?.education ?? "" }]} />
      </Panel>
    </div>
  );
}
