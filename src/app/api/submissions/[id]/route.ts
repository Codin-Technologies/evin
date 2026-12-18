import { eq } from "drizzle-orm";
import { withUserDb } from "@/lib/supabase/rls-db";
import { submissions } from "@/db/schema";
import { currentUser } from "@/lib/session";
import { readStored } from "@/lib/storage";

export const runtime = "nodejs";
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await currentUser();
  if (!user) return new Response("Unauthorised", { status: 401 });
  if (!/^[0-9a-f-]{36}$/.test(params.id)) return new Response("Not found", { status: 404 });
  const [submission] = await withUserDb(user.id, (db) => db.select().from(submissions).where(eq(submissions.id, params.id)));
  if (!submission?.storedName) return new Response("Not found", { status: 404 });
  let buf: Buffer;
  try { buf = await readStored(submission.storedName, "submissions"); }
  catch (error) {
    console.error("[storage] Could not download assignment submission", error);
    return new Response("File unavailable", { status: 500 });
  }
  return new Response(new Uint8Array(buf), { headers: { "Content-Type": submission.mime ?? "application/octet-stream", "Content-Disposition": `attachment; filename="${submission.filename ?? "submission"}"`, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store" } });
}
