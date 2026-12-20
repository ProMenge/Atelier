import { NextResponse } from "next/server";
import { DEMO_COOKIE, DEMO_MAX_AGE } from "@/lib/demo-cookie";
import { hasSupabase } from "@/lib/env";

// /demo: opens the admin as a guest. Grants no access to anything that is not already public.
export function GET(request: Request) {
  const to = (path: string) => new URL(path, request.url);
  if (!hasSupabase()) return NextResponse.redirect(to("/login"));
  const response = NextResponse.redirect(to("/admin"));
  response.cookies.set(DEMO_COOKIE, "1", {
    path: "/",
    maxAge: DEMO_MAX_AGE,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    httpOnly: false,
  });
  return response;
}
