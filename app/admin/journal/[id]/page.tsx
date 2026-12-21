import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { deleteEntry } from "../../actions";
import { DeleteButton } from "../../DeleteButton";
import { db, getLibrary, storageBase } from "../../data";
import { PageTitle } from "../../ui";
import { EntryForm, type EntryRow } from "../EntryForm";

export const metadata: Metadata = { title: "Edit entry" };

export default async function EditEntry({ params }: { params: Promise<{ id: string }> }) {
  const id = z.guid().safeParse((await params).id);
  if (!id.success) notFound();
  const supabase = await db();
  const [{ data: entry }, library] = await Promise.all([
    supabase.from("journal_entries").select("*").eq("id", id.data).maybeSingle<EntryRow>(),
    getLibrary(),
  ]);
  if (!entry) notFound();
  return (
    <>
      <PageTitle
        action={
          entry.published ? (
            <Link href={`/journal/${entry.slug}`} className="inline-flex min-h-11 items-center text-ui underline underline-offset-4">
              View on the site
            </Link>
          ) : undefined
        }
      >
        {entry.title}
      </PageTitle>
      <EntryForm entry={entry} library={library} storageBase={storageBase()} />
      <section className="mt-16 border-t border-rule pt-6">
        <h2 className="mb-2 text-ui">Delete this entry</h2>
        <p className="mb-4 text-small text-mute">It disappears from the site straight away.</p>
        <DeleteButton action={deleteEntry} id={entry.id} label={`Delete “${entry.title}”`} />
      </section>
    </>
  );
}
