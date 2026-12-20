import type { Metadata } from "next";
import Link from "next/link";
import { exitDemo, signOut } from "@/app/(auth)/actions";
import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "./AdminNav";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin · Corbel & Ash" }, robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireAdmin();
  return (
    <div className="px-page">
      {viewer.demo && (
        <p role="note" className="mt-3 bg-ink px-4 py-3 text-ui text-paper">
          Demo mode. You are exploring the admin as a guest: every screen and check works, but nothing is saved.
          You see published content only, and the messages are samples.
        </p>
      )}
      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-ink py-3">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
          <Link href="/admin" className="text-ui font-medium no-underline">
            Corbel &amp; Ash <span className="text-mute">admin</span>
          </Link>
          <AdminNav />
        </div>
        <div className="flex flex-wrap items-center gap-x-6 text-small text-mute">
          <span>{viewer.email}</span>
          <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4">
            View site
          </Link>
          <form action={viewer.demo ? exitDemo : signOut}>
            <button className="inline-flex min-h-11 cursor-pointer items-center underline underline-offset-4">{viewer.demo ? "Leave demo" : "Sign out"}</button>
          </form>
        </div>
      </header>
      <main id="main" className="py-10">
        {children}
      </main>
    </div>
  );
}
