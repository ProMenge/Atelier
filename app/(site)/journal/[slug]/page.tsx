import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TitleRise } from "@/components/TitleRise";
import { Photo } from "@/components/Photo";
import { formatMonth } from "@/lib/content";
import { getEntry, getJournal } from "@/lib/data";

export const revalidate = 3600;
export const generateStaticParams = async () => (await getJournal()).map((e) => ({ slug: e.slug }));

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const entry = await getEntry((await params).slug);
  return entry ? { title: entry.title, description: entry.summary } : {};
}

export default async function EntryPage({ params }: Params) {
  const entry = await getEntry((await params).slug);
  if (!entry) notFound();
  return (
    <article data-reading className="px-page">
      <header className="grid-12 gap-y-6 pt-[clamp(48px,6vw,100px)] pb-12">
        <p className="col-span-12 text-small text-mute">
          {entry.kind}, {formatMonth(entry.date)}, {entry.minutes} minutes
        </p>
        <TitleRise text={entry.title} className="col-span-12 text-[clamp(2.75rem,7vw,7rem)] leading-[0.9] tracking-[-0.05em] md:col-span-10" />
      </header>
      <Photo image={entry.image} ratio="3 / 2" mdRatio="21 / 9" sizes="100vw" preload />
      <div className="grid-12 gap-y-8 pt-[clamp(56px,6vw,96px)]">
        <p className="col-span-12 text-lead md:col-span-7 md:col-start-6">{entry.summary}</p>
        <div className="col-span-12 flex flex-col gap-6 md:col-span-6 md:col-start-6">
          {entry.body.map((para) => (
            <p key={para.slice(0, 24)} className="max-w-[62ch] text-body">
              {para}
            </p>
          ))}
        </div>
        <Link href="/journal" className="link-strong col-span-12 inline-flex min-h-11 items-center text-xl md:col-start-6">
          All entries
        </Link>
      </div>
    </article>
  );
}
