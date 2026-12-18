import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/session";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  const type = request.nextUrl.searchParams.get("type");
  const destinationPath = safeNext(next);

  if (!code) {
    return NextResponse.redirect(new URL("/verify-email?error=invalid", request.url));
  }

  const supabase = createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    const destination = type === "recovery" ? "/reset-password?error=invalid" : "/verify-email?error=invalid";
    return NextResponse.redirect(new URL(destination, request.url));
  }

  if (type === "recovery") {
    return NextResponse.redirect(new URL("/reset-password", request.url));
  }
  const destination = new URL(destinationPath, request.url);
  destination.searchParams.set("verified", "1");
  return NextResponse.redirect(destination);
}
