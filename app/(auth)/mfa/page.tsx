import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/auth";
import { hasSupabase } from "@/lib/env";
import { safeNext } from "@/lib/safe-next";
import { signOut } from "../actions";
import { MfaFlow } from "./MfaFlow";

export const metadata: Metadata = { title: "Two-step verification", robots: { index: false } };

export default async function MfaPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  if (!hasSupabase()) redirect("/login");
  const viewer = await getViewer();
  if (!viewer) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (!viewer.isAdmin) redirect("/login?error=not-admin");
  if (viewer.aal === "aal2") redirect(next);
  return (
    <>
      <MfaFlow next={next} />
      <form action={signOut} className="mt-12 border-t border-rule pt-4">
        <button className="inline-flex min-h-11 cursor-pointer items-center text-ui text-mute underline underline-offset-4">Sign out</button>
      </form>
    </>
  );
}
