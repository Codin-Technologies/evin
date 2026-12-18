import { and, asc, desc, eq, gt, inArray, isNull, sql } from "drizzle-orm";
import type { DB } from "@/db";
import { assignments, auditLogs, courses, enrolments, lessonNotes, lessonProgress, lessonResources, lessons, liveSessions, modules, programmeStaff, submissions, users, type LessonType } from "@/db/schema";
import { isStaff } from "@/lib/roles";
import { embedUrl, parseEAT, pct, providerFor, safeHttpsUrl } from "@/lib/lms-utils";

type User = typeof users.$inferSelect;
type Fail = { ok: false; error: string };
const fail = (error: string): Fail => ({ ok: false, error });
const clip = (s: string | undefined, n: number) => (s ?? "").trim().slice(0, n);
const FORBIDDEN = fail("You do not have permission to do that.");

// ---------- who may do what ----------
export async function canTeach(db: DB, user: User, slug: string) {
  if (isStaff(user.role)) return true;
  if (user.role !== "instructor" && user.role !== "facilitator") return false;
  const [r] = await db.select().from(programmeStaff).where(and(eq(programmeStaff.programmeSlug, slug), eq(programmeStaff.userId, user.id)));
  return !!r;
}
export async function isEnrolled(db: DB, userId: string, slug: string) {
  const [r] = await db.select({ s: enrolments.status }).from(enrolments).where(and(eq(enrolments.userId, userId), eq(enrolments.programmeSlug, slug)));
  return !!r && r.s !== "suspended";
}
export async function programmesTaughtBy(db: DB, user: User): Promise<string[]> {
  if (isStaff(user.role)) return (await db.select({ s: courses.programmeSlug }).from(courses).groupBy(courses.programmeSlug)).map((r) => r.s);
  return (await db.select({ s: programmeStaff.programmeSlug }).from(programmeStaff).where(eq(programmeStaff.userId, user.id))).map((r) => r.s);
}

// ---------- enrolment and staffing (administrators) ----------
export async function enrol(db: DB, actor: User, userId: string, slug: string, applicationId?: string) {
  if (!isStaff(actor.role)) return FORBIDDEN;
  const [u] = await db.select().from(users).where(eq(users.id, userId)); if (!u) return fail("User not found.");
  const [existing] = await db.select().from(enrolments).where(and(eq(enrolments.userId, userId), eq(enrolments.programmeSlug, slug)));
  if (existing) { if (existing.status === "suspended") await db.update(enrolments).set({ status: "active" }).where(eq(enrolments.id, existing.id)); return { ok: true as const, id: existing.id, already: true }; }
  const [e] = await db.insert(enrolments).values({ userId, programmeSlug: slug, applicationId: applicationId ?? null }).returning();
  await db.insert(auditLogs).values({ actorId: actor.id, action: "enrolment.created", entity: "enrolment", entityId: e.id, meta: { userId, slug } });
  return { ok: true as const, id: e.id, already: false };
}
export async function enrolByEmail(db: DB, actor: User, email: string, slug: string) {
  const [u] = await db.select().from(users).where(eq(users.email, email.trim().toLowerCase()));
  return u ? enrol(db, actor, u.id, slug) : fail("No account with that email.");
}
export async function setEnrolmentStatus(db: DB, actor: User, enrolmentId: string, status: "active" | "completed" | "suspended") {
  if (!isStaff(actor.role)) return FORBIDDEN;
  await db.update(enrolments).set({ status }).where(eq(enrolments.id, enrolmentId));
  await db.insert(auditLogs).values({ actorId: actor.id, action: `enrolment.${status}`, entity: "enrolment", entityId: enrolmentId });
  return { ok: true as const };
}
export async function assignStaff(db: DB, actor: User, slug: string, email: string) {
  if (!isStaff(actor.role)) return FORBIDDEN;
  const [u] = await db.select().from(users).where(eq(users.email, email.trim().toLowerCase()));
  if (!u) return fail("No account with that email.");
  if (u.role !== "instructor" && u.role !== "facilitator") return fail("Give this person the Instructor or Facilitator role first (Users page).");
  await db.insert(programmeStaff).values({ programmeSlug: slug, userId: u.id }).onConflictDoNothing();
  await db.insert(auditLogs).values({ actorId: actor.id, action: "programme.staff_added", entity: "programme", entityId: slug, meta: { userId: u.id } });
  return { ok: true as const };
}
export async function removeStaff(db: DB, actor: User, slug: string, userId: string) {
  if (!isStaff(actor.role)) return FORBIDDEN;
  await db.delete(programmeStaff).where(and(eq(programmeStaff.programmeSlug, slug), eq(programmeStaff.userId, userId)));
  return { ok: true as const };
}
export const listStaff = (db: DB, slug: string) => db.select({ id: users.id, name: users.fullName, email: users.email, role: users.role }).from(programmeStaff).innerJoin(users, eq(users.id, programmeStaff.userId)).where(eq(programmeStaff.programmeSlug, slug));
export const listEnrolments = (db: DB, slug: string) => db.select({ id: enrolments.id, userId: users.id, name: users.fullName, email: users.email, status: enrolments.status, createdAt: enrolments.createdAt }).from(enrolments).innerJoin(users, eq(users.id, enrolments.userId)).where(eq(enrolments.programmeSlug, slug)).orderBy(asc(users.fullName));

// ---------- content authoring (instructors and staff of that programme) ----------
async function slugOf(db: DB, kind: "course" | "module" | "lesson" | "assignment" | "resource", id: string): Promise<string | null> {
  if (kind === "course") return (await db.select({ s: courses.programmeSlug }).from(courses).where(eq(courses.id, id)))[0]?.s ?? null;
  if (kind === "module") return (await db.select({ s: courses.programmeSlug }).from(modules).innerJoin(courses, eq(courses.id, modules.courseId)).where(eq(modules.id, id)))[0]?.s ?? null;
  if (kind === "lesson") return (await db.select({ s: courses.programmeSlug }).from(lessons).innerJoin(modules, eq(modules.id, lessons.moduleId)).innerJoin(courses, eq(courses.id, modules.courseId)).where(eq(lessons.id, id)))[0]?.s ?? null;
  if (kind === "resource") return (await db.select({ s: courses.programmeSlug }).from(lessonResources).innerJoin(lessons, eq(lessons.id, lessonResources.lessonId)).innerJoin(modules, eq(modules.id, lessons.moduleId)).innerJoin(courses, eq(courses.id, modules.courseId)).where(eq(lessonResources.id, id)))[0]?.s ?? null;
  return (await db.select({ s: assignments.programmeSlug }).from(assignments).where(eq(assignments.id, id)))[0]?.s ?? null;
}
async function guard(db: DB, actor: User, kind: Parameters<typeof slugOf>[1], id: string) {
  const slug = await slugOf(db, kind, id);
  return slug && (await canTeach(db, actor, slug)) ? slug : null;
}
const nextPos = async (db: DB, table: "course" | "module" | "lesson", parent: string) => {
  const q = table === "course" ? db.select({ m: sql<number>`coalesce(max(${courses.position}), -1)::int` }).from(courses).where(eq(courses.programmeSlug, parent))
    : table === "module" ? db.select({ m: sql<number>`coalesce(max(${modules.position}), -1)::int` }).from(modules).where(eq(modules.courseId, parent))
    : db.select({ m: sql<number>`coalesce(max(${lessons.position}), -1)::int` }).from(lessons).where(eq(lessons.moduleId, parent));
  return (await q)[0].m + 1;
};

export async function createCourse(db: DB, actor: User, slug: string, d: { title: string; summary?: string }) {
  if (!(await canTeach(db, actor, slug))) return FORBIDDEN;
  const title = clip(d.title, 200); if (!title) return fail("Enter a course title.");
  const [c] = await db.insert(courses).values({ programmeSlug: slug, title, summary: clip(d.summary, 1000) || null, position: await nextPos(db, "course", slug) }).returning();
  return { ok: true as const, id: c.id };
}
export async function createModule(db: DB, actor: User, courseId: string, title: string) {
  if (!(await guard(db, actor, "course", courseId))) return FORBIDDEN;
  const t = clip(title, 200); if (!t) return fail("Enter a module title.");
  const [m] = await db.insert(modules).values({ courseId, title: t, position: await nextPos(db, "module", courseId) }).returning();
  return { ok: true as const, id: m.id };
}
export async function createLesson(db: DB, actor: User, moduleId: string, d: { title: string; type: string; body?: string; videoUrl?: string; linkUrl?: string; durationMin?: string }) {
  if (!(await guard(db, actor, "module", moduleId))) return FORBIDDEN;
  const title = clip(d.title, 200); if (!title) return fail("Enter a lesson title.");
  if (!["video", "document", "reading", "link"].includes(d.type)) return fail("Choose a lesson type.");
  const type = d.type as LessonType; let video: string | null = null, link: string | null = null;
  if (type === "video") { video = embedUrl(d.videoUrl ?? ""); if (!video) return fail("Use a YouTube or Vimeo link (https)."); }
  if (type === "link") { link = safeHttpsUrl(d.linkUrl ?? ""); if (!link) return fail("Enter a valid https link."); }
  if (type === "reading" && !clip(d.body, 20000)) return fail("Write the reading content.");
  const dur = d.durationMin ? Number(d.durationMin) : null; if (dur !== null && !(Number.isInteger(dur) && dur > 0 && dur < 1000)) return fail("Duration must be a whole number of minutes.");
  const [l] = await db.insert(lessons).values({ moduleId, title, type, body: clip(d.body, 20000) || null, videoUrl: video, linkUrl: link, durationMin: dur, position: await nextPos(db, "lesson", moduleId) }).returning();
  return { ok: true as const, id: l.id };
}
export async function setPublished(db: DB, actor: User, kind: "course" | "lesson" | "assignment", id: string, value: boolean) {
  if (!(await guard(db, actor, kind, id))) return FORBIDDEN;
  if (kind === "course") await db.update(courses).set({ published: value }).where(eq(courses.id, id));
  else if (kind === "lesson") await db.update(lessons).set({ published: value }).where(eq(lessons.id, id));
  else await db.update(assignments).set({ published: value }).where(eq(assignments.id, id));
  return { ok: true as const };
}
export async function deleteItem(db: DB, actor: User, kind: "course" | "module" | "lesson" | "assignment" | "resource", id: string) {
  if (!(await guard(db, actor, kind, id))) return FORBIDDEN;
  if (kind === "course") await db.delete(courses).where(eq(courses.id, id));
  else if (kind === "module") await db.delete(modules).where(eq(modules.id, id));
  else if (kind === "lesson") await db.delete(lessons).where(eq(lessons.id, id));
  else if (kind === "resource") await db.delete(lessonResources).where(eq(lessonResources.id, id));
  else await db.delete(assignments).where(eq(assignments.id, id));
  await db.insert(auditLogs).values({ actorId: actor.id, action: `${kind}.deleted`, entity: kind, entityId: id });
  return { ok: true as const };
}
export async function addResource(db: DB, actor: User, lessonId: string, f: { filename: string; storedName: string; mime: string; size: number }) {
  if (!(await guard(db, actor, "lesson", lessonId))) return FORBIDDEN;
  await db.insert(lessonResources).values({ lessonId, ...f });
  return { ok: true as const };
}

// ---------- reading the course (learners see published items only) ----------
export async function getOutline(db: DB, slug: string, o: { publishedOnly: boolean; userId?: string }) {
  const cs = await db.select().from(courses).where(and(eq(courses.programmeSlug, slug), o.publishedOnly ? eq(courses.published, true) : undefined)).orderBy(asc(courses.position), asc(courses.createdAt));
  if (!cs.length) return [];
  const ms = await db.select().from(modules).where(inArray(modules.courseId, cs.map((c) => c.id))).orderBy(asc(modules.position));
  const ls = ms.length ? await db.select().from(lessons).where(and(inArray(lessons.moduleId, ms.map((m) => m.id)), o.publishedOnly ? eq(lessons.published, true) : undefined)).orderBy(asc(lessons.position), asc(lessons.createdAt)) : [];
  const done = new Set<string>();
  if (o.userId && ls.length) for (const r of await db.select({ id: lessonProgress.lessonId }).from(lessonProgress).where(and(eq(lessonProgress.userId, o.userId), inArray(lessonProgress.lessonId, ls.map((l) => l.id)), sql`${lessonProgress.completedAt} is not null`))) done.add(r.id);
  return cs.map((c) => ({ ...c, modules: ms.filter((m) => m.courseId === c.id).map((m) => ({ ...m, lessons: ls.filter((l) => l.moduleId === m.id).map((l) => ({ ...l, done: done.has(l.id) })) })) }));
}
export type Outline = Awaited<ReturnType<typeof getOutline>>;
export const flatLessons = (o: Outline) => o.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => ({ ...l, courseTitle: c.title, moduleTitle: m.title }))));

export async function progressFor(db: DB, userId: string, slug: string) {
  const all = flatLessons(await getOutline(db, slug, { publishedOnly: true, userId }));
  const done = all.filter((l) => l.done).length;
  return { done, total: all.length, pct: pct(done, all.length) };
}

/** Loads a lesson if the viewer is enrolled in its programme, or teaches it (preview). Unpublished items are visible to teachers only. */
export async function openLesson(db: DB, user: User, lessonId: string) {
  const [row] = await db.select({ l: lessons, c: courses }).from(lessons).innerJoin(modules, eq(modules.id, lessons.moduleId)).innerJoin(courses, eq(courses.id, modules.courseId)).where(eq(lessons.id, lessonId));
  if (!row) return null;
  const slug = row.c.programmeSlug, teacher = await canTeach(db, user, slug);
  if (!teacher && !((await isEnrolled(db, user.id, slug)) && row.l.published && row.c.published)) return null;
  const resources = await db.select().from(lessonResources).where(eq(lessonResources.lessonId, lessonId));
  const [prog] = await db.select().from(lessonProgress).where(and(eq(lessonProgress.userId, user.id), eq(lessonProgress.lessonId, lessonId)));
  const [note] = await db.select().from(lessonNotes).where(and(eq(lessonNotes.userId, user.id), eq(lessonNotes.lessonId, lessonId)));
  return { lesson: row.l, course: row.c, slug, teacher, resources, completed: !!prog?.completedAt, note: note?.body ?? "" };
}
export async function visitLesson(db: DB, userId: string, lessonId: string) {
  await db.insert(lessonProgress).values({ userId, lessonId }).onConflictDoUpdate({ target: [lessonProgress.userId, lessonProgress.lessonId], set: { lastVisitedAt: new Date() } });
}
export async function markLesson(db: DB, user: User, lessonId: string, done: boolean) {
  const open = await openLesson(db, user, lessonId); if (!open) return fail("Lesson not found.");
  if (open.teacher && !(await isEnrolled(db, user.id, open.slug))) return fail("Preview only: you are not enrolled as a learner.");
  await db.insert(lessonProgress).values({ userId: user.id, lessonId, completedAt: done ? new Date() : null })
    .onConflictDoUpdate({ target: [lessonProgress.userId, lessonProgress.lessonId], set: { completedAt: done ? new Date() : null, lastVisitedAt: new Date() } });
  return { ok: true as const };
}
export async function saveNote(db: DB, user: User, lessonId: string, body: string) {
  const open = await openLesson(db, user, lessonId); if (!open) return fail("Lesson not found.");
  const text = clip(body, 5000);
  if (!text) await db.delete(lessonNotes).where(and(eq(lessonNotes.userId, user.id), eq(lessonNotes.lessonId, lessonId)));
  else await db.insert(lessonNotes).values({ userId: user.id, lessonId, body: text }).onConflictDoUpdate({ target: [lessonNotes.userId, lessonNotes.lessonId], set: { body: text, updatedAt: new Date() } });
  return { ok: true as const };
}
/** The lesson to resume: last visited, otherwise the first one not yet completed. */
export async function continueTarget(db: DB, userId: string, slug: string) {
  const all = flatLessons(await getOutline(db, slug, { publishedOnly: true, userId })); if (!all.length) return null;
  const ids = all.map((l) => l.id);
  const [last] = await db.select({ id: lessonProgress.lessonId }).from(lessonProgress).where(and(eq(lessonProgress.userId, userId), inArray(lessonProgress.lessonId, ids))).orderBy(desc(lessonProgress.lastVisitedAt)).limit(1);
  const lastLesson = all.find((l) => l.id === last?.id);
  return (lastLesson && !lastLesson.done ? lastLesson : all.find((l) => !l.done) ?? lastLesson ?? all[0]).id;
}
export const myEnrolments = (db: DB, userId: string) => db.select({ id: enrolments.id, slug: enrolments.programmeSlug, status: enrolments.status, createdAt: enrolments.createdAt }).from(enrolments).where(eq(enrolments.userId, userId)).orderBy(desc(enrolments.createdAt));

export async function learnerProgress(db: DB, slug: string) {
  const total = flatLessons(await getOutline(db, slug, { publishedOnly: true })).map((l) => l.id);
  const people = await listEnrolments(db, slug);
  const done = total.length && people.length ? await db.select({ userId: lessonProgress.userId, n: sql<number>`count(*)::int` }).from(lessonProgress).where(and(inArray(lessonProgress.lessonId, total), inArray(lessonProgress.userId, people.map((p) => p.userId)), sql`${lessonProgress.completedAt} is not null`)).groupBy(lessonProgress.userId) : [];
  return people.map((p) => { const n = done.find((d) => d.userId === p.userId)?.n ?? 0; return { ...p, done: n, total: total.length, pct: pct(n, total.length) }; });
}

// ---------- live sessions ----------
export async function createLiveSession(db: DB, actor: User, slug: string, d: { title: string; description?: string; startsAt: string; endsAt: string; url: string }) {
  if (!(await canTeach(db, actor, slug))) return FORBIDDEN;
  const title = clip(d.title, 200); if (!title) return fail("Enter a session title.");
  const url = safeHttpsUrl(d.url); if (!url) return fail("Enter the meeting link (https).");
  const s = parseEAT(d.startsAt), e = parseEAT(d.endsAt);
  if (isNaN(+s) || isNaN(+e)) return fail("Enter valid start and end times."); if (e <= s) return fail("The end must be after the start.");
  const [r] = await db.insert(liveSessions).values({ programmeSlug: slug, title, description: clip(d.description, 2000) || null, instructorId: actor.id, startsAt: s, endsAt: e, provider: providerFor(url), meetingUrl: url }).returning();
  return { ok: true as const, id: r.id };
}
export async function deleteLiveSession(db: DB, actor: User, id: string) {
  const [s] = await db.select().from(liveSessions).where(eq(liveSessions.id, id));
  if (!s || !(await canTeach(db, actor, s.programmeSlug))) return FORBIDDEN;
  await db.delete(liveSessions).where(eq(liveSessions.id, id)); return { ok: true as const };
}
export const sessionsFor = (db: DB, slugs: string[], upcomingOnly = true) => slugs.length === 0 ? Promise.resolve([]) :
  db.select({ s: liveSessions, instructor: users.fullName }).from(liveSessions).leftJoin(users, eq(users.id, liveSessions.instructorId))
    .where(and(inArray(liveSessions.programmeSlug, slugs), upcomingOnly ? gt(liveSessions.endsAt, new Date()) : undefined)).orderBy(asc(liveSessions.startsAt));

// ---------- assignments ----------
export async function createAssignment(db: DB, actor: User, slug: string, d: { title: string; instructions: string; dueAt?: string; maxPoints?: string; allowLate?: boolean }) {
  if (!(await canTeach(db, actor, slug))) return FORBIDDEN;
  const title = clip(d.title, 200), instructions = clip(d.instructions, 10000); if (!title || !instructions) return fail("Enter a title and instructions.");
  const due = d.dueAt ? parseEAT(d.dueAt) : null; if (due && isNaN(+due)) return fail("Enter a valid due date.");
  const max = d.maxPoints ? Number(d.maxPoints) : 100; if (!(Number.isInteger(max) && max > 0 && max <= 1000)) return fail("Maximum points must be 1 to 1000.");
  const [a] = await db.insert(assignments).values({ programmeSlug: slug, title, instructions, dueAt: due, maxPoints: max, allowLate: !!d.allowLate }).returning();
  return { ok: true as const, id: a.id };
}
export async function openAssignment(db: DB, user: User, id: string) {
  const [a] = await db.select().from(assignments).where(eq(assignments.id, id)); if (!a) return null;
  const teacher = await canTeach(db, user, a.programmeSlug);
  if (!teacher && !(a.published && (await isEnrolled(db, user.id, a.programmeSlug)))) return null;
  const [sub] = await db.select().from(submissions).where(and(eq(submissions.assignmentId, id), eq(submissions.userId, user.id)));
  return { a, teacher, sub: sub ?? null };
}
export async function submitAssignment(db: DB, user: User, id: string, d: { body?: string; file?: { filename: string; storedName: string; mime: string; size: number } }) {
  const open = await openAssignment(db, user, id); if (!open || open.teacher && !(await isEnrolled(db, user.id, open.a.programmeSlug))) return fail("Assignment not found.");
  const { a, sub } = open; const now = new Date();
  if (sub?.gradedAt) return fail("This submission has been graded and can no longer be changed.");
  const late = !!a.dueAt && now > a.dueAt; if (late && !a.allowLate) return fail("The deadline has passed.");
  const body = clip(d.body, 20000); if (!body && !d.file && !sub?.storedName) return fail("Write your answer or attach a file.");
  const v = { body: body || null, ...(d.file ? { filename: d.file.filename, storedName: d.file.storedName, mime: d.file.mime, size: d.file.size } : {}) };
  await db.insert(submissions).values({ assignmentId: id, userId: user.id, ...v }).onConflictDoUpdate({ target: [submissions.assignmentId, submissions.userId], set: v });
  return { ok: true as const, late };
}
export async function gradeSubmission(db: DB, actor: User, submissionId: string, pointsIn: string, feedback: string) {
  const [row] = await db.select({ s: submissions, a: assignments }).from(submissions).innerJoin(assignments, eq(assignments.id, submissions.assignmentId)).where(eq(submissions.id, submissionId));
  if (!row || !(await canTeach(db, actor, row.a.programmeSlug))) return FORBIDDEN;
  const pts = Number(pointsIn); if (pointsIn.trim() === "" || !Number.isInteger(pts) || pts < 0 || pts > row.a.maxPoints) return fail(`Points must be a whole number from 0 to ${row.a.maxPoints}.`);
  await db.update(submissions).set({ points: pts, feedback: clip(feedback, 5000) || null, gradedAt: new Date(), gradedBy: actor.id }).where(eq(submissions.id, submissionId));
  await db.insert(auditLogs).values({ actorId: actor.id, action: "submission.graded", entity: "submission", entityId: submissionId, meta: { points: pts } });
  return { ok: true as const };
}
export const listSubmissions = (db: DB, assignmentId: string) => db.select({ s: submissions, name: users.fullName, email: users.email }).from(submissions).innerJoin(users, eq(users.id, submissions.userId)).where(eq(submissions.assignmentId, assignmentId)).orderBy(asc(submissions.gradedAt), desc(submissions.submittedAt));
export async function assignmentsFor(db: DB, slug: string, o: { userId?: string; all?: boolean }) {
  const list = await db.select().from(assignments).where(and(eq(assignments.programmeSlug, slug), o.all ? undefined : eq(assignments.published, true))).orderBy(asc(assignments.dueAt), asc(assignments.createdAt));
  const subs = o.userId && list.length ? await db.select().from(submissions).where(and(eq(submissions.userId, o.userId), inArray(submissions.assignmentId, list.map((a) => a.id)))) : [];
  const counts = o.all && list.length ? await db.select({ id: submissions.assignmentId, n: sql<number>`count(*)::int`, ungraded: sql<number>`count(*) filter (where ${submissions.gradedAt} is null)::int` }).from(submissions).where(inArray(submissions.assignmentId, list.map((a) => a.id))).groupBy(submissions.assignmentId) : [];
  return list.map((a) => ({ ...a, sub: subs.find((s) => s.assignmentId === a.id) ?? null, total: counts.find((c) => c.id === a.id)?.n ?? 0, ungraded: counts.find((c) => c.id === a.id)?.ungraded ?? 0 }));
}
void isNull;
