import { NextResponse } from "next/server";
import { enquiries } from "@/db/schema";
import { KINDS, formFor, validate, type Kind } from "@/lib/forms";
import { limited } from "@/lib/ratelimit";
import { withAnonymousDb } from "@/lib/supabase/rls-db";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(`enquiry:${ip}`, 10, 3_600_000)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  let body: { kind?: string; programme?: string; data?: Record<string, unknown> };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (!body.kind || !KINDS.includes(body.kind as Kind)) return NextResponse.json({ error: "Unknown form." }, { status: 400 });
  const fields = formFor(body.kind as Kind, body.programme);
  if (!fields) return NextResponse.json({ error: "Unknown programme." }, { status: 400 });
  if (body.data?.website_url) return NextResponse.json({ ok: true, reference: "EVN-OK" }); // honeypot: pretend success
  const result = validate(fields, body.data);
  if (!result.ok) return NextResponse.json({ error: "Please check the highlighted fields.", errors: result.errors }, { status: 422 });
  const reference = `EVN-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  try {
    await withAnonymousDb((db) => db.insert(enquiries).values({ reference, kind: body.kind!, programmeSlug: body.programme ?? null, data: result.clean }));
  } catch (e) {
    console.error("Could not store enquiry", e);
    return NextResponse.json({ error: "We could not save your message. Please email info@evin.ac.tz." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, reference });
}
