import { sql } from "drizzle-orm";
import { pgTable, pgEnum, uuid, text, timestamp, jsonb, integer, boolean, index, primaryKey, uniqueIndex } from "drizzle-orm/pg-core";

export const ROLES = ["super_admin", "admin", "programme_manager", "instructor", "facilitator", "student", "corporate_admin"] as const;
export const APP_STATUSES = ["submitted", "in_review", "info_requested", "approved", "rejected", "withdrawn"] as const;
export type Role = (typeof ROLES)[number];
export type AppStatus = (typeof APP_STATUSES)[number];

export const roleEnum = pgEnum("role", ROLES);
export const userStatusEnum = pgEnum("user_status", ["active", "suspended"]);
export const appStatusEnum = pgEnum("application_status", APP_STATUSES);
export const messageKindEnum = pgEnum("message_kind", ["internal", "to_applicant", "from_applicant"]);

const now = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  phone: text("phone"),
  role: roleEnum("role").notNull().default("student"),
  status: userStatusEnum("status").notNull().default("active"),
  emailVerifiedAt: timestamp("email_verified_at", { withTimezone: true }),
  createdAt: now(),
});

export const profiles = pgTable("user_profiles", {
  userId: uuid("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  country: text("country"), organisation: text("organisation"), jobTitle: text("job_title"), education: text("education"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const programmesTable = pgTable("programmes", {
  slug: text("slug").primaryKey(), title: text("title").notNull(), category: text("category").notNull(),
  acceptsApplications: boolean("accepts_applications").notNull().default(false),
  published: boolean("published").notNull().default(true),
});

export const applications = pgTable("applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  reference: text("reference").notNull().unique(),
  userId: uuid("user_id").notNull().references(() => users.id),
  programmeSlug: text("programme_slug").notNull().references(() => programmesTable.slug),
  status: appStatusEnum("status").notNull().default("submitted"),
  answers: jsonb("answers").$type<Record<string, string>>().notNull(),
  createdAt: now(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  decidedAt: timestamp("decided_at", { withTimezone: true }),
}, (t) => ({
  byUser: index("applications_user_idx").on(t.userId),
  byProg: index("applications_programme_status_idx").on(t.programmeSlug, t.status),
  oneActive: uniqueIndex("applications_one_active_user_programme_uq").on(t.userId, t.programmeSlug)
    .where(sql`${t.status} in ('submitted','in_review','info_requested','approved')`),
}));

export const applicationMessages = pgTable("application_messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  authorId: uuid("author_id").notNull().references(() => users.id),
  kind: messageKindEnum("kind").notNull(),
  body: text("body").notNull(),
  createdAt: now(),
}, (t) => ({ byApp: index("application_messages_app_idx").on(t.applicationId) }));

export const applicationDocuments = pgTable("application_documents", {
  id: uuid("id").primaryKey().defaultRandom(),
  applicationId: uuid("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  uploadedBy: uuid("uploaded_by").notNull().references(() => users.id),
  filename: text("filename").notNull(), storedName: text("stored_name").notNull(), mime: text("mime").notNull(), size: integer("size").notNull(),
  createdAt: now(),
}, (t) => ({ byApp: index("application_documents_app_idx").on(t.applicationId) }));

export const emailOutbox = pgTable("email_outbox", {
  id: uuid("id").primaryKey().defaultRandom(),
  to: text("to").notNull(), subject: text("subject").notNull(), body: text("body").notNull(), template: text("template"),
  status: text("status", { enum: ["queued", "sent", "failed"] }).notNull().default("queued"),
  error: text("error"), createdAt: now(), sentAt: timestamp("sent_at", { withTimezone: true }),
});

export const emailTemplates = pgTable("email_templates", {
  key: text("key").primaryKey(), subject: text("subject").notNull(), body: text("body").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const enquiries = pgTable("enquiries", {
  id: uuid("id").primaryKey().defaultRandom(),
  reference: text("reference").notNull().unique(),
  kind: text("kind").notNull(), programmeSlug: text("programme_slug"),
  data: jsonb("data").$type<Record<string, string>>().notNull(),
  status: text("status", { enum: ["new", "handled"] }).notNull().default("new"),
  createdAt: now(),
}, (t) => ({ byKind: index("enquiries_kind_idx").on(t.kind, t.status) }));

export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  actorId: uuid("actor_id").references(() => users.id),
  action: text("action").notNull(), entity: text("entity").notNull(), entityId: text("entity_id"),
  meta: jsonb("meta").$type<Record<string, unknown>>(),
  createdAt: now(),
}, (t) => ({ byEntity: index("audit_logs_entity_idx").on(t.entity, t.entityId) }));

// ---------- Phase 3: learning portal ----------
export const lessonTypeEnum = pgEnum("lesson_type", ["video", "document", "reading", "link"]);
export const providerEnum = pgEnum("session_provider", ["zoom", "meet", "teams", "other"]);
export const enrolStatusEnum = pgEnum("enrolment_status", ["active", "completed", "suspended"]);
export type LessonType = (typeof lessonTypeEnum.enumValues)[number];

export const enrolments = pgTable("enrolments", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id),
  programmeSlug: text("programme_slug").notNull().references(() => programmesTable.slug),
  applicationId: uuid("application_id").references(() => applications.id),
  status: enrolStatusEnum("status").notNull().default("active"),
  createdAt: now(),
}, (t) => ({ uniq: uniqueIndex("enrolments_user_programme_uq").on(t.userId, t.programmeSlug), byProg: index("enrolments_programme_idx").on(t.programmeSlug) }));

export const programmeStaff = pgTable("programme_staff", {
  programmeSlug: text("programme_slug").notNull().references(() => programmesTable.slug, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  createdAt: now(),
}, (t) => ({ pk: primaryKey({ columns: [t.programmeSlug, t.userId] }) }));

export const courses = pgTable("courses", {
  id: uuid("id").primaryKey().defaultRandom(),
  programmeSlug: text("programme_slug").notNull().references(() => programmesTable.slug),
  title: text("title").notNull(), summary: text("summary"),
  position: integer("position").notNull().default(0), published: boolean("published").notNull().default(false),
  createdAt: now(),
}, (t) => ({ byProg: index("courses_programme_idx").on(t.programmeSlug) }));

export const modules = pgTable("modules", {
  id: uuid("id").primaryKey().defaultRandom(),
  courseId: uuid("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  title: text("title").notNull(), position: integer("position").notNull().default(0),
}, (t) => ({ byCourse: index("modules_course_idx").on(t.courseId) }));

export const lessons = pgTable("lessons", {
  id: uuid("id").primaryKey().defaultRandom(),
  moduleId: uuid("module_id").notNull().references(() => modules.id, { onDelete: "cascade" }),
  title: text("title").notNull(), type: lessonTypeEnum("type").notNull().default("reading"),
  body: text("body"), videoUrl: text("video_url"), linkUrl: text("link_url"), durationMin: integer("duration_min"),
  position: integer("position").notNull().default(0), published: boolean("published").notNull().default(false),
  createdAt: now(),
}, (t) => ({ byModule: index("lessons_module_idx").on(t.moduleId) }));

export const lessonResources = pgTable("lesson_resources", {
  id: uuid("id").primaryKey().defaultRandom(),
  lessonId: uuid("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  filename: text("filename").notNull(), storedName: text("stored_name").notNull(), mime: text("mime").notNull(), size: integer("size").notNull(),
  createdAt: now(),
}, (t) => ({ byLesson: index("lesson_resources_lesson_idx").on(t.lessonId) }));

export const lessonProgress = pgTable("lesson_progress", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: uuid("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  lastVisitedAt: timestamp("last_visited_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => ({ pk: primaryKey({ columns: [t.userId, t.lessonId] }) }));

export const lessonNotes = pgTable("lesson_notes", {
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: uuid("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  body: text("body").notNull(), updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => ({ pk: primaryKey({ columns: [t.userId, t.lessonId] }) }));

export const liveSessions = pgTable("live_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  programmeSlug: text("programme_slug").notNull().references(() => programmesTable.slug),
  title: text("title").notNull(), description: text("description"),
  instructorId: uuid("instructor_id").references(() => users.id),
  startsAt: timestamp("starts_at", { withTimezone: true }).notNull(), endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  provider: providerEnum("provider").notNull().default("other"), meetingUrl: text("meeting_url").notNull(),
  createdAt: now(),
}, (t) => ({ byProg: index("live_sessions_programme_idx").on(t.programmeSlug, t.startsAt) }));

export const assignments = pgTable("assignments", {
  id: uuid("id").primaryKey().defaultRandom(),
  programmeSlug: text("programme_slug").notNull().references(() => programmesTable.slug),
  courseId: uuid("course_id").references(() => courses.id, { onDelete: "set null" }),
  title: text("title").notNull(), instructions: text("instructions").notNull(),
  dueAt: timestamp("due_at", { withTimezone: true }), maxPoints: integer("max_points").notNull().default(100),
  allowLate: boolean("allow_late").notNull().default(false), published: boolean("published").notNull().default(false),
  createdAt: now(),
}, (t) => ({ byProg: index("assignments_programme_idx").on(t.programmeSlug) }));

export const submissions = pgTable("submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  assignmentId: uuid("assignment_id").notNull().references(() => assignments.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => users.id),
  body: text("body"), filename: text("filename"), storedName: text("stored_name"), mime: text("mime"), size: integer("size"),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(), late: boolean("late").notNull().default(false),
  points: integer("points"), feedback: text("feedback"),
  gradedAt: timestamp("graded_at", { withTimezone: true }), gradedBy: uuid("graded_by").references(() => users.id),
}, (t) => ({ uniq: uniqueIndex("submissions_assignment_user_uq").on(t.assignmentId, t.userId) }));
