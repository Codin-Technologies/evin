"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { withUserDb } from "@/lib/supabase/rls-db";
import { applications } from "@/db/schema";
import * as lms from "@/lib/services/lms";
import { requireUser } from "@/lib/session";
import { removeStored, saveUpload } from "@/lib/storage";
import type { FormState } from "./types";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "");
type Upload = Extract<Awaited<ReturnType<typeof saveUpload>>, { ok: true }>;
const res = (r: { ok: boolean; error?: string }, message: string): FormState => (r.ok ? { ok: true, message } : { errors: { form: (r as { error: string }).error } });
const teach = (slug: string) => revalidatePath(`/teach/${slug}`);

// ----- learners -----
export async function markLessonAction(lessonId: string, slug: string, done: boolean): Promise<void> {
  const user = await requireUser(`/learn/${slug}`);
  await withUserDb(user.id, (db) => lms.markLesson(db, user, lessonId, done));
  revalidatePath(`/learn/${slug}`, "layout");
}
export async function noteAction(lessonId: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("/learn");
  return res(await withUserDb(user.id, (db) => lms.saveNote(db, user, lessonId, s(fd, "body"))), "Note saved.");
}
export async function submitAssignmentAction(id: string, slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/learn/${slug}`);
  let file: Upload | undefined;
  const f = fd.get("file");
  if (f instanceof File && f.size > 0) { const up = await saveUpload(f, "submissions", { userId: user.id, parentId: id }); if (!up.ok) return { errors: { file: up.error } }; file = up; }
  let r: Awaited<ReturnType<typeof lms.submitAssignment>>;
  try {
    r = await withUserDb(user.id, (db) => lms.submitAssignment(db, user, id, { body: s(fd, "body"), file }));
  } catch (error) {
    if (file) {
      try { await removeStored(file.storedName, "submissions"); }
      catch (cleanupError) { throw new AggregateError([error, cleanupError], "Submission failed and its uploaded file could not be removed."); }
    }
    throw error;
  }
  if (!r.ok && file) await removeStored(file.storedName, "submissions");
  revalidatePath(`/learn/${slug}/assignments/${id}`);
  return r.ok ? { ok: true, message: r.late ? "Submitted (marked late)." : "Your work has been submitted." } : { errors: { form: r.error } };
}

// ----- instructors and staff -----
export async function createCourseAction(slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/teach/${slug}`); const r = await withUserDb(user.id, (db) => lms.createCourse(db, user, slug, { title: s(fd, "title"), summary: s(fd, "summary") }));
  teach(slug); return res(r, "Course added. Add a module next.");
}
export async function createModuleAction(courseId: string, slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/teach/${slug}`); const r = await withUserDb(user.id, (db) => lms.createModule(db, user, courseId, s(fd, "title")));
  teach(slug); return res(r, "Module added.");
}
export async function createLessonAction(moduleId: string, slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/teach/${slug}`);
  const r = await withUserDb(user.id, (db) => lms.createLesson(db, user, moduleId, { title: s(fd, "title"), type: s(fd, "type"), body: s(fd, "body"), videoUrl: s(fd, "videoUrl"), linkUrl: s(fd, "linkUrl"), durationMin: s(fd, "durationMin") }));
  teach(slug); return res(r, "Lesson added as a draft. Publish it when it is ready.");
}
export async function publishAction(kind: "course" | "lesson" | "assignment", id: string, value: boolean, slug: string): Promise<void> {
  const user = await requireUser(`/teach/${slug}`);
  await withUserDb(user.id, (db) => lms.setPublished(db, user, kind, id, value)); teach(slug);
}
export async function deleteAction(kind: "course" | "module" | "lesson" | "assignment" | "resource", id: string, slug: string): Promise<void> {
  const user = await requireUser(`/teach/${slug}`);
  await withUserDb(user.id, (db) => lms.deleteItem(db, user, kind, id)); teach(slug);
}
export async function uploadResourceAction(lessonId: string, slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/teach/${slug}`); const f = fd.get("file");
  if (!(f instanceof File)) return { errors: { file: "Choose a file." } };
  const up = await saveUpload(f, "resources", { userId: user.id, parentId: lessonId, programmeSlug: slug }); if (!up.ok) return { errors: { file: up.error } };
  let r;
  try {
    r = await withUserDb(user.id, (db) => lms.addResource(db, user, lessonId, up));
  } catch (error) {
    try { await removeStored(up.storedName, "resources"); }
    catch (cleanupError) { throw new AggregateError([error, cleanupError], "Resource metadata failed and its uploaded file could not be removed."); }
    throw error;
  }
  if (!r.ok) await removeStored(up.storedName, "resources");
  teach(slug); return res(r, "File attached.");
}
export async function createSessionAction(slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/teach/${slug}`);
  const r = await withUserDb(user.id, (db) => lms.createLiveSession(db, user, slug, { title: s(fd, "title"), description: s(fd, "description"), startsAt: s(fd, "startsAt"), endsAt: s(fd, "endsAt"), url: s(fd, "url") }));
  teach(slug); return res(r, "Live session scheduled.");
}
export async function deleteSessionAction(id: string, slug: string): Promise<void> { const user = await requireUser(`/teach/${slug}`); await withUserDb(user.id, (db) => lms.deleteLiveSession(db, user, id)); teach(slug); }
export async function createAssignmentAction(slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/teach/${slug}`);
  const r = await withUserDb(user.id, (db) => lms.createAssignment(db, user, slug, { title: s(fd, "title"), instructions: s(fd, "instructions"), dueAt: s(fd, "dueAt"), maxPoints: s(fd, "maxPoints"), allowLate: fd.get("allowLate") === "on" }));
  teach(slug); return res(r, "Assignment created as a draft. Publish it when it is ready.");
}
export async function gradeAction(submissionId: string, slug: string, assignmentId: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(`/teach/${slug}`);
  const r = await withUserDb(user.id, (db) => lms.gradeSubmission(db, user, submissionId, s(fd, "points"), s(fd, "feedback")));
  revalidatePath(`/teach/${slug}/assignments/${assignmentId}`); return res(r, "Grade saved.");
}

// ----- administrators -----
export async function enrolAction(slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("/admin"); const r = await withUserDb(user.id, (db) => lms.enrolByEmail(db, user, s(fd, "email"), slug));
  revalidatePath(`/admin/programmes/${slug}`); return res(r, "Learner enrolled.");
}
export async function enrolFromApplicationAction(appId: string, ref: string): Promise<void> {
  const user = await requireUser("/admin");
  await withUserDb(user.id, async (db) => {
    const [a] = await db.select().from(applications).where(eq(applications.id, appId));
    if (a?.status === "approved") await lms.enrol(db, user, a.userId, a.programmeSlug, a.id);
  });
  revalidatePath(`/admin/applications/${ref}`);
}
export async function enrolmentStatusAction(id: string, slug: string, status: "active" | "completed" | "suspended"): Promise<void> {
  const user = await requireUser("/admin");
  await withUserDb(user.id, (db) => lms.setEnrolmentStatus(db, user, id, status)); revalidatePath(`/admin/programmes/${slug}`);
}
export async function assignStaffAction(slug: string, _: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("/admin"); const r = await withUserDb(user.id, (db) => lms.assignStaff(db, user, slug, s(fd, "email")));
  revalidatePath(`/admin/programmes/${slug}`); return res(r, "Teaching staff added.");
}
export async function removeStaffAction(slug: string, userId: string): Promise<void> {
  const user = await requireUser("/admin");
  await withUserDb(user.id, (db) => lms.removeStaff(db, user, slug, userId)); revalidatePath(`/admin/programmes/${slug}`);
}
