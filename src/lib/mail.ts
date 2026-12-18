import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import type { DB } from "@/db";
import { emailOutbox, emailTemplates } from "@/db/schema";
import { DEFAULT_TEMPLATES, render } from "./mail-templates";

export const APP_URL = (process.env.APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Renders a stored template, records it in the outbox, and sends it if SMTP is configured. */
export async function sendTemplate(db: DB, to: string, key: string, vars: Record<string, string>) {
  const [row] = await db.select().from(emailTemplates).where(eq(emailTemplates.key, key));
  const template = row ?? DEFAULT_TEMPLATES[key];
  if (!template) throw new Error(`Unknown template ${key}`);
  const subject = render(template.subject, vars), body = render(template.body, vars).replace(/\n{3,}/g, "\n\n");
  const id = randomUUID();
  await db.insert(emailOutbox).values({ id, to, subject, body, template: key });
  if (!process.env.SMTP_HOST) {
    if (process.env.NODE_ENV !== "production" || process.env.MAIL_LOG === "1") console.log(`[evin:mail] to=${to} | ${subject}\n${body}\n`);
    return;
  }
  try {
    const nodemailer = await import("nodemailer");
    const tx = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
    await tx.sendMail({ from: process.env.MAIL_FROM ?? "Evin School of Management <info@evin.ac.tz>", to, subject, text: body });
  } catch (error) {
    await db.update(emailOutbox).set({ status: "failed", error: String(error).slice(0, 500) }).where(eq(emailOutbox.id, id));
    console.error("[evin:mail] SMTP delivery failed", error);
    return;
  }
  await db.update(emailOutbox).set({ status: "sent", sentAt: new Date() }).where(eq(emailOutbox.id, id));
}
