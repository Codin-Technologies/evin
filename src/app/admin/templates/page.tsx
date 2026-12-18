import { requirePermission } from "@/lib/session";
import { listTemplates } from "@/lib/services/admin";
import { withUserDb } from "@/lib/supabase/rls-db";
import { ActionForm } from "@/components/ActionForm";
import { Panel } from "@/components/Account";
import { templateAction } from "@/app/actions/admin";

export const metadata = { title: "Email templates" };
export default async function Templates() {
  const user = await requirePermission("editTemplates");
  const rows = await withUserDb(user.id, listTemplates);
  return (
    <div className="grid gap-6">
      <h1 className="font-display text-3xl font-extrabold text-evin-blue">Email templates</h1>
      <p className="max-w-[720px] text-evin-muted">Placeholders such as <code>{"{{name}}"}</code>, <code>{"{{programme}}"}</code>, <code>{"{{reference}}"}</code>, <code>{"{{message}}"}</code> and <code>{"{{link}}"}</code> are replaced when the email is sent.</p>
      {rows.map((t) => <Panel key={t.key}><h2 className="mb-4 font-display text-xl font-bold text-evin-blue">{t.label}</h2>
        <ActionForm action={templateAction.bind(null, t.key)} cta="Save template" fields={[{ name: "subject", label: "Subject", required: true, defaultValue: t.subject }, { name: "body", label: "Body", type: "textarea", rows: 8, required: true, defaultValue: t.body }]} /></Panel>)}
    </div>
  );
}
