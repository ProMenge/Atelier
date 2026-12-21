import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/auth";
import { hasSupabase } from "@/lib/env";
import { safeNext } from "@/lib/safe-next";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

const notices: Record<string, string> = {
  "not-admin": "This account is not on the studio's admin list.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const params = await searchParams;
  const next = safeNext(params.next);
  if (hasSupabase()) {
    const viewer = await getViewer();
    if (viewer?.isAdmin) redirect(`/mfa?next=${encodeURIComponent(next)}`);
  }
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <>
      <h1 className="mb-3 text-title">Studio sign-in.</h1>
      <p className="mb-10 text-ui text-mute">
        For the studio team only. Accounts are added by hand and every sign-in needs a code from an authenticator app.
      </p>
      {hasSupabase() ? (
        <SignInForm next={next} siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""} nonce={nonce} notice={params.error ? notices[params.error] : undefined} />
      ) : (
        <p className="border-t border-ink pt-6 text-ui">The database is not connected in this copy of the site, so sign-in is off.</p>
      )}
      {hasSupabase() && (
        <p className="mt-10 border-t border-rule pt-6 text-ui text-mute">
          Not on the team?{" "}
          {/* Plain link: /demo sets a cookie, so it must not be prefetched. */}
          <a href="/demo" className="text-ink underline underline-offset-4">
            Explore the admin as a guest
          </a>
          . Everything works except saving.
        </p>
      )}
    </>
  );
}
