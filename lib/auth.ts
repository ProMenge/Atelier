import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { hasDemoCookie } from "@/lib/demo";
import { hasSupabase } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export type Viewer = {
  id: string;
  email: string;
  /** Listed in public.admins. Every account is an admin added by hand; there is no sign-up. */
  isAdmin: boolean;
  aal: "aal1" | "aal2";
  /** Has a verified TOTP factor. */
  hasMfa: boolean;
};

/** The signed-in user with their assurance level, or null. */
export async function getViewer(): Promise<Viewer | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;

  const [{ data: aal }, { data: row }] = await Promise.all([
    supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
    // RLS lets a user read only their own row, at any assurance level.
    supabase.from("admins").select("user_id").eq("user_id", claims.sub).maybeSingle(),
  ]);

  return {
    id: claims.sub,
    email: String(claims.email ?? ""),
    isAdmin: Boolean(row),
    aal: aal?.currentLevel === "aal2" ? "aal2" : "aal1",
    hasMfa: aal?.nextLevel === "aal2",
  };
}

export type AdminContext = Viewer & {
  /** Guest mode: reads public data only, and every write stops after validation. */
  demo: boolean;
};

const GUEST: AdminContext = { id: "demo", email: "Guest (demo)", isAdmin: false, aal: "aal1", hasMfa: false, demo: true };

/** A signed-in admin at aal2 wins over the demo cookie; otherwise the cookie makes a guest. */
const adminContext = cache(async (): Promise<{ viewer: Viewer | null; ctx: AdminContext | null }> => {
  if (!hasSupabase()) return { viewer: null, ctx: null };
  const viewer = await getViewer();
  if (viewer?.isAdmin && viewer.aal === "aal2") return { viewer, ctx: { ...viewer, demo: false } };
  if (await hasDemoCookie()) return { viewer, ctx: GUEST };
  return { viewer, ctx: null };
});

/**
 * Pages and server actions under /admin call this first. Admins must have enrolled TOTP and
 * passed it in this session; the database enforces the same rule in private.is_admin().
 * Guests (demo) get a context with demo: true and no session, so RLS refuses any write anyway.
 */
export async function requireAdmin(next = "/admin"): Promise<AdminContext> {
  const { viewer, ctx } = await adminContext();
  if (ctx) return ctx;
  if (!viewer) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (!viewer.isAdmin) redirect("/login?error=not-admin");
  redirect(`/mfa?next=${encodeURIComponent(next)}`);
}
