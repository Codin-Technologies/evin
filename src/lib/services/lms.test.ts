import test, { before } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createDb, type DB } from "@/db";
import { users } from "@/db/schema";
import * as lms from "./lms";

let db: DB;
const SLUG = "design-your-future", OTHER = "leading-for-growth-and-effectiveness";
type U = typeof users.$inferSelect;
let staff: U, teacher: U, rival: U, learner: U, outsider: U;
let courseId = "", moduleId = "", readingId = "", videoId = "", assignmentId = "";
const mk = async (email: string, role: U["role"]) => (await db.insert(users).values({ id: randomUUID(), email, fullName: email.split("@")[0], role, emailVerifiedAt: new Date() }).returning())[0];
const ok = <T extends { ok: boolean }>(r: T) => { assert.equal(r.ok, true, JSON.stringify(r)); return r as Extract<T, { ok: true }>; };

before(async () => {
  db = await createDb("memory://");
  staff = await mk("pm@evin.ac.tz", "programme_manager"); teacher = await mk("teacher@evin.ac.tz", "instructor"); rival = await mk("rival@evin.ac.tz", "instructor");
  learner = await mk("learner@example.com", "student"); outsider = await mk("outsider@example.com", "student");
});

test("staffing: only instructors/facilitators can be assigned; enrolment is staff-only", async () => {
  assert.equal((await lms.assignStaff(db, staff, SLUG, "learner@example.com")).ok, false);
  ok(await lms.assignStaff(db, staff, SLUG, "teacher@evin.ac.tz"));
  assert.equal((await lms.assignStaff(db, teacher, SLUG, "rival@evin.ac.tz")).ok, false, "instructor cannot assign staff");
  assert.equal((await lms.enrol(db, teacher, learner.id, SLUG)).ok, false, "instructor cannot enrol");
  ok(await lms.enrol(db, staff, learner.id, SLUG));
  assert.equal(ok(await lms.enrol(db, staff, learner.id, SLUG)).already, true, "enrolment is idempotent");
});

test("authoring is limited to staff of that programme", async () => {
  assert.equal((await lms.createCourse(db, rival, SLUG, { title: "Hijack" })).ok, false, "unassigned instructor blocked");
  assert.equal((await lms.createCourse(db, teacher, OTHER, { title: "Wrong programme" })).ok, false, "instructor blocked on other programme");
  courseId = ok(await lms.createCourse(db, teacher, SLUG, { title: "Idea to income", summary: "Core course" })).id;
  moduleId = ok(await lms.createModule(db, teacher, courseId, "Module 1")).id;
  assert.equal((await lms.createModule(db, rival, courseId, "Nope")).ok, false);
  assert.equal((await lms.createLesson(db, teacher, moduleId, { title: "Bad video", type: "video", videoUrl: "https://evil.example/x" })).ok, false);
  assert.equal((await lms.createLesson(db, teacher, moduleId, { title: "Bad link", type: "link", linkUrl: "javascript:alert(1)" })).ok, false);
  assert.equal((await lms.createLesson(db, teacher, moduleId, { title: "Empty", type: "reading" })).ok, false);
  readingId = ok(await lms.createLesson(db, teacher, moduleId, { title: "Welcome", type: "reading", body: "Hello learners", durationMin: "5" })).id;
  videoId = ok(await lms.createLesson(db, teacher, moduleId, { title: "Intro video", type: "video", videoUrl: "https://youtu.be/dQw4w9WgXcQ" })).id;
});

test("learners see nothing until published, and only if enrolled", async () => {
  assert.equal((await lms.getOutline(db, SLUG, { publishedOnly: true })).length, 0);
  assert.equal(await lms.openLesson(db, learner, readingId), null, "course and lesson unpublished");
  assert.ok(await lms.openLesson(db, teacher, readingId), "instructor can preview drafts");
  assert.equal((await lms.openLesson(db, rival, readingId)), null, "unassigned instructor cannot preview");
  ok(await lms.setPublished(db, teacher, "course", courseId, true));
  ok(await lms.setPublished(db, teacher, "lesson", readingId, true));
  ok(await lms.setPublished(db, teacher, "lesson", videoId, true));
  assert.equal((await lms.setPublished(db, rival, "lesson", videoId, false)).ok, false);
  assert.ok(await lms.openLesson(db, learner, readingId));
  assert.equal(await lms.openLesson(db, outsider, readingId), null, "not enrolled");
});

test("progress, notes and continue-learning", async () => {
  assert.deepEqual(await lms.progressFor(db, learner.id, SLUG), { done: 0, total: 2, pct: 0 });
  assert.equal(await lms.continueTarget(db, learner.id, SLUG), readingId, "starts at first lesson");
  ok(await lms.markLesson(db, learner, readingId, true));
  assert.equal((await lms.progressFor(db, learner.id, SLUG)).pct, 50);
  await lms.visitLesson(db, learner.id, videoId);
  assert.equal(await lms.continueTarget(db, learner.id, SLUG), videoId, "resumes last visited, unfinished lesson");
  ok(await lms.saveNote(db, learner, readingId, "My note"));
  assert.equal((await lms.openLesson(db, learner, readingId))!.note, "My note");
  assert.equal((await lms.markLesson(db, outsider, readingId, true)).ok, false, "outsider cannot record progress");
  assert.equal((await lms.markLesson(db, teacher, readingId, true)).ok, false, "teacher preview does not count as learner progress");
  ok(await lms.markLesson(db, learner, readingId, false));
  assert.equal((await lms.progressFor(db, learner.id, SLUG)).done, 0);
  const t = await lms.learnerProgress(db, SLUG); assert.equal(t.length, 1); assert.equal(t[0].total, 2);
});

test("an unpublished lesson does not count towards progress", async () => {
  const extra = ok(await lms.createLesson(db, teacher, moduleId, { title: "Draft", type: "reading", body: "x" })).id;
  assert.equal((await lms.progressFor(db, learner.id, SLUG)).total, 2);
  assert.equal(await lms.openLesson(db, learner, extra), null);
});

test("live sessions validate links and times", async () => {
  const d = { title: "Kick-off", startsAt: "2030-01-10T09:00", endsAt: "2030-01-10T10:00", url: "https://us02web.zoom.us/j/123" };
  assert.equal((await lms.createLiveSession(db, teacher, SLUG, { ...d, url: "http://insecure.example/x" })).ok, false);
  assert.equal((await lms.createLiveSession(db, teacher, SLUG, { ...d, endsAt: "2030-01-10T08:00" })).ok, false);
  assert.equal((await lms.createLiveSession(db, rival, SLUG, d)).ok, false);
  ok(await lms.createLiveSession(db, teacher, SLUG, d));
  const up = await lms.sessionsFor(db, [SLUG]); assert.equal(up.length, 1); assert.equal(up[0].s.provider, "zoom");
  ok(await lms.createLiveSession(db, teacher, SLUG, { ...d, title: "Past", startsAt: "2020-01-10T09:00", endsAt: "2020-01-10T10:00" }));
  assert.equal((await lms.sessionsFor(db, [SLUG])).length, 1, "past sessions are not upcoming");
});

test("assignments: visibility, deadline, grading rights, locking", async () => {
  assignmentId = ok(await lms.createAssignment(db, teacher, SLUG, { title: "Business idea", instructions: "Describe your idea", dueAt: "2099-01-01T00:00", maxPoints: "50" })).id;
  assert.equal(await lms.openAssignment(db, learner, assignmentId), null, "draft is hidden");
  ok(await lms.setPublished(db, teacher, "assignment", assignmentId, true));
  assert.equal((await lms.submitAssignment(db, outsider, assignmentId, { body: "hi" })).ok, false, "not enrolled");
  assert.equal((await lms.submitAssignment(db, learner, assignmentId, {})).ok, false, "empty submission");
  ok(await lms.submitAssignment(db, learner, assignmentId, { body: "v1" }));
  ok(await lms.submitAssignment(db, learner, assignmentId, { body: "v2" }));
  const subs = await lms.listSubmissions(db, assignmentId); assert.equal(subs.length, 1); assert.equal(subs[0].s.body, "v2");
  assert.equal((await lms.gradeSubmission(db, rival, subs[0].s.id, "10", "")).ok, false, "unassigned cannot grade");
  assert.equal((await lms.gradeSubmission(db, teacher, subs[0].s.id, "51", "")).ok, false, "over max points");
  assert.equal((await lms.gradeSubmission(db, teacher, subs[0].s.id, "", "")).ok, false, "points required");
  ok(await lms.gradeSubmission(db, teacher, subs[0].s.id, "42", "Good work"));
  assert.equal((await lms.submitAssignment(db, learner, assignmentId, { body: "v3" })).ok, false, "graded work is locked");
  const mine = await lms.assignmentsFor(db, SLUG, { userId: learner.id }); assert.equal(mine[0].sub?.points, 42);
});

test("deadline: closed unless late work is allowed", async () => {
  const closed = ok(await lms.createAssignment(db, teacher, SLUG, { title: "Old", instructions: "x", dueAt: "2020-01-01T00:00" })).id;
  const late = ok(await lms.createAssignment(db, teacher, SLUG, { title: "Late ok", instructions: "x", dueAt: "2020-01-01T00:00", allowLate: true })).id;
  await lms.setPublished(db, teacher, "assignment", closed, true); await lms.setPublished(db, teacher, "assignment", late, true);
  assert.equal((await lms.submitAssignment(db, learner, closed, { body: "x" })).ok, false);
  assert.equal(ok(await lms.submitAssignment(db, learner, late, { body: "x" })).late, true);
});

test("suspended learners lose access; deleting content cascades", async () => {
  const [e] = await lms.listEnrolments(db, SLUG);
  ok(await lms.setEnrolmentStatus(db, staff, e.id, "suspended"));
  assert.equal(await lms.openLesson(db, learner, readingId), null);
  ok(await lms.setEnrolmentStatus(db, staff, e.id, "active"));
  assert.ok(await lms.openLesson(db, learner, readingId));
  assert.equal((await lms.deleteItem(db, rival, "course", courseId)).ok, false);
  ok(await lms.deleteItem(db, teacher, "course", courseId));
  assert.equal((await lms.getOutline(db, SLUG, { publishedOnly: false })).length, 0);
});
