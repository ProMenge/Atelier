import { NextResponse, type NextRequest } from "next/server";
import { adminCsp } from "@/lib/csp";
import { DEMO_COOKIE } from "@/lib/demo-cookie";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * Runs only for the admin and sign-in pages (see matcher): refreshes the Supabase session
 * cookie and sets a per-request nonce CSP. Public pages stay static and get the CSP from
 * next.config.ts. The gate here is optimistic; requireAdmin() and RLS do the real checks.
 */
export async function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = adminCsp(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const { response, claims } = await updateSession(request, requestHeaders);

  const path = request.nextUrl.pathname;
  const guest = request.cookies.get(DEMO_COOKIE)?.value === "1";
  if (!claims && !guest && (path === "/admin" || path.startsWith("/admin/"))) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(path)}`;
    const redirect = NextResponse.redirect(url);
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    redirect.headers.set("Content-Security-Policy", csp);
    return redirect;
  }

  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/login", "/mfa"],
};
