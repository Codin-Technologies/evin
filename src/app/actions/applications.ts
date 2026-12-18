"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { applications } from "@/db/schema";
import * as apps from "@/lib/services/applications";
import { requireUser } from "@/lib/session";
import { removeStored, saveUpload } from "@/lib/storage";
import { withUserDb } from "@/lib/supabase/rls-db";
import type { FormState } from "./types";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "");

export async function applyAction(slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/apply/${slug}`);
  const r = await withUserDb(user.id, (db) => apps.submitApplication(db, user, slug, Object.fromEntries(fd.entries())));
  if (!r.ok) return { errors: r.errors };
  redirect(`/dashboard/applications/${r.reference}?submitted=1`);
}

async function ownApp<T>(ref: string, work: (user: Awaited<ReturnType<typeof requireUser>>, db: import("@/db").DB, app: typeof applications.$inferSelect) => Promise<T>): Promise<T | null> {
  const user = await requireUser(`/dashboard/applications/${ref}`);
  return withUserDb(user.id, async (db) => {
    const [app] = await db.select().from(applications).where(eq(applications.reference, ref));
    if (!app || app.userId !== user.id) return null;
    return work(user, db, app);
  });
}

export async function replyAction(ref: string, _: FormState, fd: FormData): Promise<FormState> {
  const result = await ownApp(ref, async (user, db, app) => apps.applicantReply(db, user, app.id, s(fd, "body")));
  if (!result) return { errors: { form: "Application not found." } };
  const r = result;
  if (!r.ok) return { errors: { body: r.error } };
  revalidatePath(`/dashboard/applications/${ref}`);
  return { ok: true, message: "Your reply has been sent." };
}

export async function withdrawAction(ref: string): Promise<void> {
  await ownApp(ref, async (user, db, app) => apps.withdraw(db, user, app.id));
  revalidatePath(`/dashboard/applications/${ref}`);
}

export async function uploadAction(ref: string, _: FormState, fd: FormData): Promise<FormState> {
  const file = fd.get("file");
  if (!(file instanceof File)) return { errors: { file: "Choose a file to upload." } };
  let result;
  let uploadedName: string | undefined;
  try {
    result = await ownApp(ref, async (user, db, app) => {
      const saved = await saveUpload(file, "applications", { userId: user.id, parentId: app.id });
      if (!saved.ok) return { ok: false as const, error: saved.error };
      uploadedName = saved.storedName;
      const ok = await apps.addDocument(db, user, app.id, saved);
      return ok ? { ok: true as const } : { ok: false as const, error: `You can attach up to ${apps.MAX_DOCS} documents, and not after a decision.` };
    });
  } catch (error) {
    if (uploadedName) {
      try { await removeStored(uploadedName, "applications"); }
      catch (cleanupError) { throw new AggregateError([error, cleanupError], "Document metadata failed and its uploaded file could not be removed."); }
    }
    throw error;
  }
  if (!result) return { errors: { form: "Application not found." } };
  if (!result.ok && uploadedName) await removeStored(uploadedName, "applications");
  if (!result.ok) return { errors: { file: result.error } };
  revalidatePath(`/dashboard/applications/${ref}`);
  return { ok: true, message: "Document uploaded." };
}
