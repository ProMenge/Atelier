import type { Metadata } from "next";
import Link from "next/link";
import { TitleRise } from "@/components/TitleRise";
import { Photo } from "@/components/Photo";
import { formatMonth, type JournalKind } from "@/lib/content";
import { getJournal } from "@/lib/data";

export const metadata: Metadata = { title: "Journal" };

const kinds: JournalKind[] = ["Essay", "Process", "Site notes"];
const plural: Record<JournalKind, string> = { Essay: "Essays", Process: "Process", "Site notes": "Site notes" };

export default async function JournalPage({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const [{ kind }, journal] = await Promise.all([searchParams, getJournal()]);
  const active = kinds.find((k) => k === kind);
  const [featured, ...others] = journal;
  if (!featured) return null;
  const list = active ? journal.filter((e) => e.kind === active) : others;

  return (
    <div className="px-page">
      <div className="grid-12 items-end gap-y-6 mt-[clamp(48px,6vw,100px)] mb-14">
        <TitleRise text="Journal." className="col-span-12 text-display md:col-span-8" />
        <p className="col-span-12 text-lg text-mute md:col-span-4">
          Essays, site notes and material studies, written in the studio between drawings.
        </p>
      </div>

      {!active && (
        <Link href={`/journal/${featured.slug}`} className="grid-12 items-start gap-y-8 border-t border-ink pt-8 no-underline">
          <Photo image={featured.image} ratio="3 / 2" sizes="(min-width: 768px) 58vw, 100vw" preload className="col-span-12 md:col-span-7" />
          <div className="col-span-12 flex flex-col gap-5 md:col-span-4 md:col-start-9">
            <span className="text-small text-mute">
              {featured.kind}, {formatMonth(featured.date)}, {featured.minutes} minutes
            </span>
            <span className="text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[0.95] tracking-[-0.04em]">{featured.title}</span>
            <span className="text-[1.1875rem] leading-normal text-mute">{featured.summary}</span>
            <span className="link-strong text-xl">Read the essay</span>
          </div>
        </Link>
      )}

      <div className="mt-section flex flex-wrap gap-x-7 border-t border-ink border-b border-b-rule py-2 text-[clamp(1.25rem,1.8vw,1.625rem)] tracking-[-0.015em]" role="group" aria-label="Filter by kind">
        <FilterLink href="/journal" label="Everything" count={journal.length} active={!active} />
        {kinds.map((k) => (
          <FilterLink key={k} href={`/journal?kind=${encodeURIComponent(k)}`} label={plural[k]} count={journal.filter((e) => e.kind === k).length} active={active === k} />
        ))}
      </div>

      <div className="grid-12 gap-y-18 pt-10">
        {list.map((e, i) => (
          <Link key={e.slug} href={`/journal/${e.slug}`} className="col-span-12 flex flex-col gap-3.5 no-underline md:col-span-4">
            <Photo reveal={i % 2 ? "right" : "left"} image={e.image} ratio="3 / 2" sizes="(min-width: 768px) 32vw, 100vw" />
            <span className="text-small text-mute">
              {e.kind}, {formatMonth(e.date)}
            </span>
            <span className="text-[1.75rem] leading-[1.05] tracking-[-0.025em]">{e.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function FilterLink({ href, label, count, active }: { href: string; label: string; count: number; active: boolean }) {
  return (
    <Link href={href} scroll={false} transitionTypes={["filter"]} aria-current={active ? "true" : undefined} className={`inline-flex min-h-11 items-baseline pt-3 ${active ? "link-strong" : "text-mute no-underline"}`}>
      {label}
      <sup className="relative -top-[0.7em] ml-0.5 inline-block align-baseline text-micro no-underline">{count}</sup>
    </Link>
  );
}
