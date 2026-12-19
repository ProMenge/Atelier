import "server-only";
import { redirect } from "next/navigation";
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

/**
 * Pages and server actions under /admin call this first. Admins must have enrolled TOTP and
 * passed it in this session; the database enforces the same rule in private.is_admin().
 */
export async function requireAdmin(next = "/admin") {
  const viewer = await getViewer();
  if (!viewer) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (!viewer.isAdmin) redirect("/login?error=not-admin");
  if (viewer.aal !== "aal2") redirect(`/mfa?next=${encodeURIComponent(next)}`);
  return viewer;
}
