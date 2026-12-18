"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { withUserDb } from "@/lib/supabase/rls-db";
import { APP_STATUSES, type AppStatus } from "@/db/schema";
import * as apps from "@/lib/services/applications";
import * as admin from "@/lib/services/admin";
import { requirePermission } from "@/lib/session";
import type { FormState } from "./types";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "");

export async function statusAction(appId: string, ref: string, _: FormState, fd: FormData): Promise<FormState> {
  const actor = await requirePermission("manageApplications");
  const to = s(fd, "status") as AppStatus;
  if (!APP_STATUSES.includes(to)) return { errors: { status: "Choose a status." } };
  const r = await withUserDb(actor.id, (db) => apps.changeStatus(db, actor, appId, to, s(fd, "message")));
  if (!r.ok) return { errors: { form: r.error } };
  revalidatePath(`/admin/applications/${ref}`);
  return { ok: true, message: "Status updated and the applicant has been notified." };
}

export async function noteAction(appId: string, ref: string, _: FormState, fd: FormData): Promise<FormState> {
  const actor = await requirePermission("manageApplications");
  if (!(await withUserDb(actor.id, (db) => apps.addInternalNote(db, actor, appId, s(fd, "body"))))) return { errors: { body: "Write a note first." } };
  revalidatePath(`/admin/applications/${ref}`);
  return { ok: true, message: "Note saved." };
}

export async function roleAction(userId: string, fd: FormData): Promise<void> {
  await requirePermission("assignRoles");
  const { error } = await createClient().rpc("admin_set_user_role", { target_id: userId, new_role: s(fd, "role") });
  if (error) throw error;
  revalidatePath("/admin/users");
}

export async function userStatusAction(userId: string, to: "active" | "suspended"): Promise<void> {
  await requirePermission("manageUsers");
  const { error } = await createClient().rpc("admin_set_user_status", { target_id: userId, new_status: to });
  if (error) throw error;
  revalidatePath("/admin/users");
}

export async function templateAction(key: string, _: FormState, fd: FormData): Promise<FormState> {
  const actor = await requirePermission("editTemplates");
  const ok = await withUserDb(actor.id, (db) => admin.saveTemplate(db, actor, key, s(fd, "subject"), s(fd, "body")));
  return ok ? { ok: true, message: "Template saved." } : { errors: { form: "Subject and body are required." } };
}

export async function enquiryHandledAction(id: string): Promise<void> {
  const actor = await requirePermission("viewEnquiries");
  await withUserDb(actor.id, (db) => admin.markEnquiryHandled(db, id));
  revalidatePath("/admin/enquiries");
}
