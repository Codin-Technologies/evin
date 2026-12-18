import { eq } from "drizzle-orm";
import { withUserDb } from "@/lib/supabase/rls-db";
import { lessonResources } from "@/db/schema";
import { currentUser } from "@/lib/session";
import { openLesson } from "@/lib/services/lms";
import { readStored } from "@/lib/storage";

export const runtime = "nodejs";
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await currentUser();
  if (!user) return new Response("Unauthorised", { status: 401 });
  if (!/^[0-9a-f-]{36}$/.test(params.id)) return new Response("Not found", { status: 404 });
  const r = await withUserDb(user.id, async (db) => {
    const [resource] = await db.select().from(lessonResources).where(eq(lessonResources.id, params.id));
    if (!resource || !(await openLesson(db, user, resource.lessonId))) return null;
    return resource;
  });
  if (!r) return new Response("Not found", { status: 404 });
  let buf: Buffer;
  try { buf = await readStored(r.storedName, "resources"); }
  catch (error) {
    console.error("[storage] Could not download course resource", error);
    return new Response("File unavailable", { status: 500 });
  }
  return new Response(new Uint8Array(buf), { headers: { "Content-Type": r.mime, "Content-Disposition": `attachment; filename="${r.filename}"`, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store" } });
}
