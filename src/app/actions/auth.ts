"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { currentUser, safeNext } from "@/lib/session";
import { limited, resetLimit } from "@/lib/ratelimit";
import { passwordProblem } from "@/lib/security";
import type { FormState } from "./types";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "");
const ip = () => headers().get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

export async function registerAction(_: FormState, fd: FormData): Promise<FormState> {
  if (limited(`register:${ip()}`, 10, 3_600_000)) return { errors: { form: "Too many attempts. Please try again later." } };
  const fullName = s(fd, "fullName").trim();
  const email = s(fd, "email").trim().toLowerCase();
  if (fullName.length < 2 || fullName.length > 120) return { errors: { fullName: "Enter your full name" } };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { errors: { email: "Enter a valid email address" } };
  if (s(fd, "password") !== s(fd, "confirm")) return { errors: { confirm: "Passwords do not match" } };
  const passwordError = passwordProblem(s(fd, "password"));
  if (passwordError) return { errors: { password: passwordError } };
  const phone = s(fd, "phone").trim();
  if (phone && !/^[+\d][\d\s()-]{6,19}$/.test(phone)) return { errors: { phone: "Enter a valid telephone number" } };
  const supabase = createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password: s(fd, "password"),
    options: {
      emailRedirectTo: `${process.env.APP_URL ?? "http://localhost:3000"}/auth/callback?next=${encodeURIComponent(safeNext(s(fd, "next")))}`,
      data: { full_name: fullName, phone: s(fd, "phone").trim() },
    },
  });
  if (error) return { errors: { form: error.message } };
  redirect("/verify-email?sent=1");
}

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  const key = `login:${ip()}:${s(fd, "email").toLowerCase()}`;
  if (limited(key, 8, 900_000)) return { errors: { form: "Too many attempts. Please wait 15 minutes and try again." } };
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: s(fd, "email").trim(), password: s(fd, "password") });
  if (error || !data.user) return { errors: { form: "Incorrect email or password." } };
  if (!data.user.email_confirmed_at) {
    await supabase.auth.signOut();
    return { errors: { form: "Please verify your email address before signing in." } };
  }
  const { data: profile, error: profileError } = await supabase
    .from("users")
    .select("role, status")
    .eq("id", data.user.id)
    .maybeSingle();
  if (profileError) {
    await supabase.auth.signOut();
    return { errors: { form: "We could not load your account. Please try again later." } };
  }
  if (!profile || profile.status !== "active") {
    await supabase.auth.signOut();
    return { errors: { form: "This account is unavailable. Please contact Evin." } };
  }
  resetLimit(key);
  const role = profile.role;
  redirect(safeNext(s(fd, "next"), ["super_admin", "admin", "programme_manager"].includes(role ?? "") ? "/admin" : "/dashboard"));
}

export async function logoutAction() {
  await createClient().auth.signOut();
  redirect("/");
}

export async function forgotAction(_: FormState, fd: FormData): Promise<FormState> {
  if (limited(`forgot:${ip()}`, 5, 3_600_000)) return { errors: { form: "Too many requests. Please try again later." } };
  const supabase = createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(s(fd, "email").trim().toLowerCase(), {
    redirectTo: `${process.env.APP_URL ?? "http://localhost:3000"}/auth/callback?type=recovery`,
  });
  if (error) return { errors: { form: "We could not send a reset email right now. Please try again later." } };
  return { ok: true, message: "If an account exists for that email, we have sent a reset link." };
}

export async function resetAction(_: FormState, fd: FormData): Promise<FormState> {
  if (s(fd, "password") !== s(fd, "confirm")) return { errors: { confirm: "Passwords do not match" } };
  const passwordError = passwordProblem(s(fd, "password"));
  if (passwordError) return { errors: { password: passwordError } };
  const supabase = createClient();
  const { error } = await supabase.auth.updateUser({ password: s(fd, "password") });
  if (error) return { errors: { form: error.message } };
  await supabase.auth.signOut();
  redirect("/login?reset=1");
}

export async function resendVerificationAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = s(fd, "email").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { errors: { email: "Enter a valid email address" } };
  if (limited(`resend:${ip()}:${email}`, 3, 3_600_000)) return { errors: { form: "Too many requests. Please try again later." } };
  const { error } = await createClient().auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${process.env.APP_URL ?? "http://localhost:3000"}/auth/callback?next=%2Fdashboard` },
  });
  if (error) return { errors: { form: "We could not send a confirmation email right now. Please try again later." } };
  return { ok: true, message: "If the account needs verification, a new confirmation email has been sent." };
}

export async function profileAction(_: FormState, fd: FormData): Promise<FormState> {
  const u = await currentUser(); if (!u) redirect("/login");
  const supabase = createClient();
  const fullName = s(fd, "fullName").trim();
  const phone = s(fd, "phone").trim();
  const errors: Record<string, string> = {};
  if (fullName.length < 2 || fullName.length > 120) errors.fullName = "Enter your full name";
  if (phone && !/^[+\d][\d\s()-]{6,19}$/.test(phone)) errors.phone = "Enter a valid telephone number";
  if (Object.keys(errors).length) return { errors };

  const { error: userError } = await supabase
    .from("users")
    .update({ full_name: fullName, phone: phone || null })
    .eq("id", u.id);
  if (userError) return { errors: { form: userError.message } };

  const cut = (value: string) => value.trim().slice(0, 200) || null;
  const { error: profileError } = await supabase
    .from("user_profiles")
    .upsert({
      user_id: u.id,
      country: cut(s(fd, "country")),
      organisation: cut(s(fd, "organisation")),
      job_title: cut(s(fd, "jobTitle")),
      education: cut(s(fd, "education")),
    });
  if (profileError) return { errors: { form: profileError.message } };
  revalidatePath("/dashboard");
  return { ok: true, message: "Profile saved." };
}
