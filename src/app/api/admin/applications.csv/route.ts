import { currentUser } from "@/lib/session";
import { can } from "@/lib/roles";
import { listForStaff, STATUS_LABEL } from "@/lib/services/applications";
import { withUserDb } from "@/lib/supabase/rls-db";

export const runtime = "nodejs";
// Spreadsheet formula-injection guard: cells starting with = + - @ are prefixed with an apostrophe.
const cell = (v: unknown) => { let t = String(v ?? ""); if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`; return `"${t.replace(/"/g, '""')}"`; };

export async function GET(req: Request) {
  const user = await currentUser();
  if (!user || !can(user.role, "manageApplications")) return new Response("Forbidden", { status: 403 });
  const u = new URL(req.url);
  const rows = await withUserDb(user.id, (db) => listForStaff(db, { programme: u.searchParams.get("programme") ?? undefined, status: u.searchParams.get("status") ?? undefined, q: u.searchParams.get("q") ?? undefined }));
  const head = ["Reference", "Applicant", "Email", "Programme", "Status", "Submitted", "Answers"];
  const lines = [head, ...rows.map((r) => [r.reference, r.applicantName, r.applicantEmail, r.programmeSlug, STATUS_LABEL[r.status], r.createdAt.toISOString(), JSON.stringify(r.answers)])];
  return new Response(lines.map((l) => l.map(cell).join(",")).join("\r\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="applications.csv"', "Cache-Control": "no-store" } });
}
