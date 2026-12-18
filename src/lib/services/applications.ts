import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import type { DB } from "@/db";
import { applicationDocuments, applicationMessages, applications, auditLogs, programmesTable, profiles, users, type AppStatus } from "@/db/schema";
import { PROGRAMMES, bySlug } from "@/lib/programmes";
import { validate } from "@/lib/forms";
import { APP_URL, sendTemplate } from "@/lib/mail";

type User = typeof users.$inferSelect;
export const ACTIVE: AppStatus[] = ["submitted", "in_review", "info_requested", "approved"];
// What staff may move an application to from each state.
export const TRANSITIONS: Record<AppStatus, AppStatus[]> = {
  submitted: ["in_review", "info_requested", "approved", "rejected"],
  in_review: ["info_requested", "approved", "rejected"],
  info_requested: ["in_review", "approved", "rejected"],
  approved: [], rejected: [], withdrawn: [],
};
export const STATUS_LABEL: Record<AppStatus, string> = { submitted: "Submitted", in_review: "In review", info_requested: "More information requested", approved: "Approved", rejected: "Not successful", withdrawn: "Withdrawn" };
const TEMPLATE: Partial<Record<AppStatus, string>> = { in_review: "application_in_review", info_requested: "application_info_requested", approved: "application_approved", rejected: "application_rejected" };
const reference = () => `EVN-APP-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
const audit = (db: DB, actorId: string | null, action: string, entityId: string, meta?: Record<string, unknown>) =>
  db.insert(auditLogs).values({ actorId, action, entity: "application", entityId, meta });

export async function submitApplication(db: DB, user: User, slug: string, data: unknown) {
  const prog = bySlug(slug);
  if (!prog || prog.apply.kind !== "application") return { ok: false as const, errors: { form: "This programme is not open for online applications." } };
  if (!user.emailVerifiedAt) return { ok: false as const, errors: { form: "Please confirm your email address before applying." } };
  const [dbProg] = await db.select().from(programmesTable).where(eq(programmesTable.slug, slug));
  if (!dbProg?.acceptsApplications || !dbProg.published) return { ok: false as const, errors: { form: "This programme is not accepting applications." } };
  const [dup] = await db.select({ id: applications.id }).from(applications).where(and(eq(applications.userId, user.id), eq(applications.programmeSlug, slug), sql`${applications.status} in ('submitted','in_review','info_requested','approved')`));
  if (dup) return { ok: false as const, errors: { form: "You already have an active application for this programme." } };
  const v = validate(prog.apply.fields, data);
  if (!v.ok) return { ok: false as const, errors: v.errors };
  const ref = reference();
  let app: typeof applications.$inferSelect;
  try {
    [app] = await db.insert(applications).values({ reference: ref, userId: user.id, programmeSlug: slug, answers: v.clean }).returning();
  } catch (error) {
    if (
      typeof error === "object" && error !== null && "code" in error && error.code === "23505"
      && "constraint" in error && error.constraint === "applications_one_active_user_programme_uq"
    ) {
      return { ok: false as const, errors: { form: "You already have an active application for this programme." } };
    }
    throw error;
  }
  await audit(db, user.id, "application.submitted", app.id, { reference: ref });
  await sendTemplate(db, user.email, "application_received", { name: user.fullName, programme: prog.title, reference: ref, link: `${APP_URL}/dashboard/applications/${ref}` });
  return { ok: true as const, reference: ref, id: app.id };
}

const cols = { id: applications.id, reference: applications.reference, status: applications.status, programmeSlug: applications.programmeSlug, answers: applications.answers,
  createdAt: applications.createdAt, updatedAt: applications.updatedAt, applicantName: users.fullName, applicantEmail: users.email, userId: users.id };

export const listForUser = (db: DB, userId: string) =>
  db.select(cols).from(applications).innerJoin(users, eq(users.id, applications.userId)).where(eq(applications.userId, userId)).orderBy(desc(applications.createdAt));

export function listForStaff(db: DB, f: { programme?: string; status?: string; q?: string }) {
  const where = [f.programme ? eq(applications.programmeSlug, f.programme) : undefined, f.status ? eq(applications.status, f.status as AppStatus) : undefined,
    f.q ? or(ilike(users.fullName, `%${f.q}%`), ilike(users.email, `%${f.q}%`), ilike(applications.reference, `%${f.q}%`)) : undefined];
  return db.select(cols).from(applications).innerJoin(users, eq(users.id, applications.userId)).where(and(...where)).orderBy(desc(applications.createdAt)).limit(500);
}

/** Loads one application with its thread and documents. Applicants may only load their own; staff may load any. */
export async function getApplication(db: DB, ref: string, viewer: { id: string; staff: boolean }) {
  const [app] = await db.select({ ...cols, org: profiles.organisation, jobTitle: profiles.jobTitle, phone: users.phone }).from(applications)
    .innerJoin(users, eq(users.id, applications.userId)).leftJoin(profiles, eq(profiles.userId, users.id)).where(eq(applications.reference, ref));
  if (!app || (!viewer.staff && app.userId !== viewer.id)) return null;
  const messages = await db.select({ id: applicationMessages.id, kind: applicationMessages.kind, body: applicationMessages.body, createdAt: applicationMessages.createdAt, author: users.fullName })
    .from(applicationMessages).innerJoin(users, eq(users.id, applicationMessages.authorId)).where(eq(applicationMessages.applicationId, app.id)).orderBy(applicationMessages.createdAt);
  const docs = await db.select().from(applicationDocuments).where(eq(applicationDocuments.applicationId, app.id)).orderBy(applicationDocuments.createdAt);
  return { app, messages: viewer.staff ? messages : messages.filter((m) => m.kind !== "internal"), docs };
}

export async function changeStatus(db: DB, actor: User, appId: string, to: AppStatus, message?: string) {
  const [app] = await db.select().from(applications).where(eq(applications.id, appId));
  if (!app) return { ok: false as const, error: "Application not found." };
  if (!TRANSITIONS[app.status].includes(to)) return { ok: false as const, error: `Cannot move from “${STATUS_LABEL[app.status]}” to “${STATUS_LABEL[to]}”.` };
  const note = message?.trim().slice(0, 3000) ?? "";
  if (to === "info_requested" && !note) return { ok: false as const, error: "Say what information is needed." };
  const decided = to === "approved" || to === "rejected";
  await db.update(applications).set({ status: to, updatedAt: new Date(), decidedAt: decided ? new Date() : null }).where(eq(applications.id, appId));
  if (note) await db.insert(applicationMessages).values({ applicationId: appId, authorId: actor.id, kind: "to_applicant", body: note });
  await audit(db, actor.id, "application.status", appId, { from: app.status, to });
  const [applicant] = await db.select().from(users).where(eq(users.id, app.userId));
  const key = TEMPLATE[to];
  if (key && applicant) await sendTemplate(db, applicant.email, key, { name: applicant.fullName, programme: bySlug(app.programmeSlug)?.title ?? app.programmeSlug, reference: app.reference, message: note, link: `${APP_URL}/dashboard/applications/${app.reference}` });
  return { ok: true as const };
}

export async function addInternalNote(db: DB, actor: User, appId: string, body: string) {
  const text = body.trim().slice(0, 3000); if (!text) return false;
  await db.insert(applicationMessages).values({ applicationId: appId, authorId: actor.id, kind: "internal", body: text });
  return true;
}

export async function applicantReply(db: DB, user: User, appId: string, body: string) {
  const [app] = await db.select().from(applications).where(and(eq(applications.id, appId), eq(applications.userId, user.id)));
  if (!app) return { ok: false as const, error: "Application not found." };
  if (app.status !== "info_requested") return { ok: false as const, error: "No reply is requested for this application." };
  const text = body.trim().slice(0, 3000); if (!text) return { ok: false as const, error: "Write your reply first." };
  await db.insert(applicationMessages).values({ applicationId: appId, authorId: user.id, kind: "from_applicant", body: text });
  await db.update(applications).set({ status: "in_review", updatedAt: new Date() }).where(eq(applications.id, appId));
  await audit(db, user.id, "application.reply", appId);
  return { ok: true as const };
}

export async function withdraw(db: DB, user: User, appId: string) {
  const [app] = await db.select().from(applications).where(and(eq(applications.id, appId), eq(applications.userId, user.id)));
  if (!app || !["submitted", "in_review", "info_requested"].includes(app.status)) return false;
  await db.update(applications).set({ status: "withdrawn", updatedAt: new Date() }).where(eq(applications.id, appId));
  await audit(db, user.id, "application.withdrawn", appId);
  return true;
}

export const MAX_DOCS = 8;
export async function addDocument(db: DB, user: User, appId: string, d: { filename: string; storedName: string; mime: string; size: number }) {
  const [app] = await db.select().from(applications).where(and(eq(applications.id, appId), eq(applications.userId, user.id)));
  if (!app || ["rejected", "withdrawn"].includes(app.status)) return false;
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(applicationDocuments).where(eq(applicationDocuments.applicationId, appId));
  if (n >= MAX_DOCS) return false;
  await db.insert(applicationDocuments).values({ applicationId: appId, uploadedBy: user.id, ...d });
  return true;
}

export async function stats(db: DB) {
  const byStatus = await db.select({ status: applications.status, n: sql<number>`count(*)::int` }).from(applications).groupBy(applications.status);
  const [u] = await db.select({ n: sql<number>`count(*)::int` }).from(users);
  const m = Object.fromEntries(byStatus.map((r) => [r.status, r.n])) as Partial<Record<AppStatus, number>>;
  return { users: u.n, total: byStatus.reduce((a, r) => a + r.n, 0), pending: (m.submitted ?? 0) + (m.in_review ?? 0) + (m.info_requested ?? 0), approved: m.approved ?? 0, rejected: m.rejected ?? 0, programmes: PROGRAMMES.length };
}
