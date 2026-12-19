import Link from "next/link";
import { db } from "./data";
import { PageTitle } from "./ui";

export default async function AdminHome() {
  const supabase = await db();
  const count = (table: string, filter?: (q: any) => any) => {
    let q = supabase.from(table).select("id", { count: "exact", head: true });
    if (filter) q = filter(q);
    return q.then((r: { count: number | null }) => r.count ?? 0);
  };
  const [projects, drafts, entries, unread] = await Promise.all([
    count("projects"),
    count("projects", (q) => q.eq("published", false)),
    count("journal_entries"),
    count("contact_messages", (q) => q.eq("handled", false)),
  ]);
  const tiles = [
    { href: "/admin/projects", label: "Projects", value: projects, note: drafts ? `${drafts} draft${drafts > 1 ? "s" : ""}` : "All published" },
    { href: "/admin/journal", label: "Journal entries", value: entries, note: "Essays, process, site notes" },
    { href: "/admin/messages", label: "New messages", value: unread, note: "From the contact form" },
  ];
  return (
    <>
      <PageTitle>Studio admin.</PageTitle>
      <p className="mb-10 max-w-[60ch] text-ui text-mute">
        Concept project: this admin edits sample content for a fictional studio. Changes appear on the public site within seconds.
      </p>
      <ul className="grid gap-px border border-rule bg-rule md:grid-cols-3">
        {tiles.map((t) => (
          <li key={t.href} className="bg-paper">
            <Link href={t.href} className="flex flex-col gap-2 p-6 no-underline hover:bg-stone hover:text-ink">
              <span className="text-small text-mute">{t.label}</span>
              <span className="text-headline">{t.value}</span>
              <span className="text-small text-mute">{t.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
