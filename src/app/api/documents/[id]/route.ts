import { eq } from "drizzle-orm";
import { withUserDb } from "@/lib/supabase/rls-db";
import { applicationDocuments, applications } from "@/db/schema";
import { currentUser } from "@/lib/session";
import { isStaff } from "@/lib/roles";
import { readStored } from "@/lib/storage";

export const runtime = "nodejs";
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await currentUser();
  if (!user) return new Response("Unauthorised", { status: 401 });
  if (!/^[0-9a-f-]{36}$/.test(params.id)) return new Response("Not found", { status: 404 });
  const [row] = await withUserDb(user.id, (db) => db.select({ d: applicationDocuments, owner: applications.userId }).from(applicationDocuments).innerJoin(applications, eq(applications.id, applicationDocuments.applicationId)).where(eq(applicationDocuments.id, params.id)));
  if (!row || (row.owner !== user.id && !isStaff(user.role))) return new Response("Not found", { status: 404 });
  let buf: Buffer;
  try { buf = await readStored(row.d.storedName, "applications"); }
  catch (error) {
    console.error("[storage] Could not download application document", error);
    return new Response("File unavailable", { status: 500 });
  }
  return new Response(new Uint8Array(buf), { headers: { "Content-Type": row.d.mime, "Content-Disposition": `attachment; filename="${row.d.filename}"`, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store" } });
}
