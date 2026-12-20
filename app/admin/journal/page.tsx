import type { Metadata } from "next";
import Link from "next/link";
import { formatMonth } from "@/lib/content";
import { db } from "../data";
import { Notice, PageTitle, primaryButton } from "../ui";

export const metadata: Metadata = { title: "Journal" };

export default async function AdminJournal({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string; demo?: string }> }) {
  const params = await searchParams;
  const supabase = await db();
  const { data: entries } = await supabase
    .from("journal_entries")
    .select("id, title, kind, published, published_at, created_at")
    .order("published_at", { ascending: false, nullsFirst: true });
  return (
    <>
      <PageTitle action={<Link href="/admin/journal/new" className={primaryButton}>New entry</Link>}>Journal.</PageTitle>
      {params.saved && <Notice>Entry saved. The public site is updated.</Notice>}
      {params.deleted && <Notice>Entry deleted.</Notice>}
      {params.demo === "saved" && <Notice>Demo mode: the form passed every check, but nothing was saved.</Notice>}
      {params.demo === "deleted" && <Notice>Demo mode: nothing was deleted.</Notice>}
      <table className="w-full border-collapse text-left text-ui">
        <caption className="sr-only">Journal entries, newest first</caption>
        <thead className="text-small text-mute">
          <tr className="border-b border-ink">
            <th scope="col" className="py-2 font-normal">Title</th>
            <th scope="col" className="hidden py-2 font-normal sm:table-cell">Kind</th>
            <th scope="col" className="py-2 font-normal">Status</th>
          </tr>
        </thead>
        <tbody>
          {(entries ?? []).map((e) => (
            <tr key={e.id} className="border-b border-rule">
              <td className="py-3 pr-4">
                <Link href={`/admin/journal/${e.id}`} className="inline-flex min-h-11 items-center underline underline-offset-4">
                  {e.title}
                </Link>
              </td>
              <td className="hidden py-3 pr-4 text-mute sm:table-cell">{e.kind}</td>
              <td className="py-3">
                {e.published ? `Published ${formatMonth(e.published_at ?? e.created_at, "short")}` : <span className="bg-stone px-2 py-0.5">Draft</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {entries?.length === 0 && <p className="mt-6 text-ui text-mute">No entries yet.</p>}
    </>
  );
}
