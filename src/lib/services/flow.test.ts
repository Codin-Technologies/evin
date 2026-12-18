import test, { before } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { createDb, type DB } from "@/db";
import { users } from "@/db/schema";
import * as apps from "./applications";
import * as admin from "./admin";

let db: DB;
const SLUG = "design-your-future";
const answers = { education: "BSc Economics", intake: "April 6, 2027", motivation: "Build a business" };
const addUser = (data: Omit<typeof users.$inferInsert, "id">) =>
  db.insert(users).values({ id: randomUUID(), ...data });
before(async () => {
  (process.env as Record<string, string | undefined>).NODE_ENV = "production";
  db = await createDb("memory://");
});

test("unverified applicants cannot apply; verified profiles can", async () => {
  const [u] = await addUser({ email: "amina@example.com", fullName: "Amina Juma" }).returning();
  const r1 = await apps.submitApplication(db, u, SLUG, answers);
  assert.equal(r1.ok, false);
  await db.update(users).set({ emailVerifiedAt: new Date() }).where(eq(users.id, u.id));
  const [verified] = await db.select().from(users).where(eq(users.id, u.id));
  assert.ok((await apps.submitApplication(db, verified, SLUG, answers)).ok);
});

test("application journey: submit, duplicate blocked, info request, reply, approve", async () => {
  const [u] = await addUser({ email: "journey@example.com", fullName: "Journey Learner", emailVerifiedAt: new Date() }).returning();
  const [staff] = await addUser({ email: "pm@evin.ac.tz", fullName: "Programme Manager", role: "programme_manager", emailVerifiedAt: new Date() }).returning();
  assert.equal((await apps.submitApplication(db, u, SLUG, { ...answers, intake: "May 2030" })).ok, false);
  const s = await apps.submitApplication(db, u, SLUG, answers);
  assert.ok(s.ok); if (!s.ok) return;
  assert.equal((await apps.submitApplication(db, u, SLUG, answers)).ok, false, "duplicate active application");
  assert.equal((await apps.changeStatus(db, staff, s.id, "info_requested", "")).ok, false, "message required");
  assert.ok((await apps.changeStatus(db, staff, s.id, "info_requested", "Please upload your transcript")).ok);
  assert.ok((await apps.applicantReply(db, u, s.id, "Uploaded.")).ok);
  assert.ok((await apps.changeStatus(db, staff, s.id, "approved", "Welcome")).ok);
  assert.equal((await apps.changeStatus(db, staff, s.id, "rejected")).ok, false, "approved is final");
});

test("applicants cannot read others' applications; internal notes stay hidden", async () => {
  const [a] = await db.select().from(users).where(eq(users.email, "journey@example.com"));
  const [staff] = await db.select().from(users).where(eq(users.email, "pm@evin.ac.tz"));
  const list = await apps.listForUser(db, a.id); const ref = list[0].reference;
  await apps.addInternalNote(db, staff, list[0].id, "Strong candidate");
  const other = await addUser({ email: "other@example.com", fullName: "Other" }).returning();
  assert.equal(await apps.getApplication(db, ref, { id: other[0].id, staff: false }), null);
  const mine = await apps.getApplication(db, ref, { id: a.id, staff: false });
  assert.ok(mine && !mine.messages.some((m) => m.kind === "internal"));
  const asStaff = await apps.getApplication(db, ref, { id: staff.id, staff: true });
  assert.ok(asStaff?.messages.some((m) => m.kind === "internal"));
});

test("role management protects the last super administrator", async () => {
  const [sa] = await addUser({ email: "root@evin.ac.tz", fullName: "Root", role: "super_admin" }).returning();
  const [other] = await db.select().from(users).where(eq(users.email, "other@example.com"));
  assert.ok((await admin.setRole(db, sa, other.id, "admin")).ok);
  assert.equal((await admin.setRole(db, sa, sa.id, "student")).ok, false, "cannot demote self");
  const [sa2] = await addUser({ email: "root2@evin.ac.tz", fullName: "Root2", role: "super_admin" }).returning();
  assert.ok((await admin.setUserStatus(db, sa, sa2.id, "suspended")).ok);
  const [sa3] = await db.select().from(users).where(eq(users.id, sa.id));
  assert.equal((await admin.setRole(db, { ...sa3, id: other.id }, sa.id, "student")).ok, false, "last active super admin is protected");
});
