import { desc, eq, ilike, or, sql } from "drizzle-orm";
import type { DB } from "@/db";
import { auditLogs, emailOutbox, emailTemplates, enquiries, users, ROLES, type Role } from "@/db/schema";
import { DEFAULT_TEMPLATES } from "@/lib/mail-templates";

type User = typeof users.$inferSelect;
export const listUsers = (db: DB, q?: string) =>
  db.select({ id: users.id, email: users.email, fullName: users.fullName, role: users.role, status: users.status, verified: users.emailVerifiedAt, createdAt: users.createdAt })
    .from(users).where(q ? or(ilike(users.email, `%${q}%`), ilike(users.fullName, `%${q}%`)) : undefined).orderBy(desc(users.createdAt)).limit(300);

async function guardLastSuperAdmin(db: DB, target: User) {
  if (target.role !== "super_admin") return false;
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(users).where(sql`${users.role} = 'super_admin' and ${users.status} = 'active'`);
  return n <= 1;
}

export async function setRole(db: DB, actor: User, targetId: string, role: string) {
  if (!ROLES.includes(role as Role)) return { ok: false as const, error: "Unknown role." };
  const [t] = await db.select().from(users).where(eq(users.id, targetId)); if (!t) return { ok: false as const, error: "User not found." };
  if (t.id === actor.id) return { ok: false as const, error: "You cannot change your own role." };
  if (role !== "super_admin" && (await guardLastSuperAdmin(db, t))) return { ok: false as const, error: "There must be at least one active super administrator." };
  await db.update(users).set({ role: role as Role }).where(eq(users.id, targetId));
  await db.insert(auditLogs).values({ actorId: actor.id, action: "user.role", entity: "user", entityId: targetId, meta: { from: t.role, to: role } });
  return { ok: true as const };
}

export async function setUserStatus(db: DB, actor: User, targetId: string, status: "active" | "suspended") {
  const [t] = await db.select().from(users).where(eq(users.id, targetId)); if (!t) return { ok: false as const, error: "User not found." };
  if (t.id === actor.id) return { ok: false as const, error: "You cannot suspend your own account." };
  if (t.role === "super_admin" && actor.role !== "super_admin") return { ok: false as const, error: "Only a super administrator can change this account." };
  if (status === "suspended" && (await guardLastSuperAdmin(db, t))) return { ok: false as const, error: "There must be at least one active super administrator." };
  await db.update(users).set({ status }).where(eq(users.id, targetId));
  await db.insert(auditLogs).values({ actorId: actor.id, action: `user.${status}`, entity: "user", entityId: targetId });
  return { ok: true as const };
}

export const listEnquiries = (db: DB) => db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(300);
export const listOutbox = (db: DB) => db.select().from(emailOutbox).orderBy(desc(emailOutbox.createdAt)).limit(100);
export const listAudit = (db: DB) => db.select({ id: auditLogs.id, action: auditLogs.action, entity: auditLogs.entity, entityId: auditLogs.entityId, createdAt: auditLogs.createdAt, actor: users.fullName })
  .from(auditLogs).leftJoin(users, eq(users.id, auditLogs.actorId)).orderBy(desc(auditLogs.createdAt)).limit(100);
export async function listTemplates(db: DB) {
  const rows = await db.select().from(emailTemplates);
  return Object.entries(DEFAULT_TEMPLATES).map(([key, d]) => ({ key, label: d.label, subject: rows.find((r) => r.key === key)?.subject ?? d.subject, body: rows.find((r) => r.key === key)?.body ?? d.body }));
}
export async function saveTemplate(db: DB, actor: User, key: string, subject: string, body: string) {
  if (!(key in DEFAULT_TEMPLATES) || !subject.trim() || !body.trim() || subject.length > 200 || body.length > 5000) return false;
  await db.insert(emailTemplates).values({ key, subject, body }).onConflictDoUpdate({ target: emailTemplates.key, set: { subject, body, updatedAt: new Date() } });
  await db.insert(auditLogs).values({ actorId: actor.id, action: "template.saved", entity: "email_template", entityId: key });
  return true;
}
export async function markEnquiryHandled(db: DB, id: string) { await db.update(enquiries).set({ status: "handled" }).where(eq(enquiries.id, id)); }
