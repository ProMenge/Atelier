import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { TitleRise } from "@/components/TitleRise";
import { Photo } from "@/components/Photo";
import { typeLabel, type ProjectType } from "@/lib/content";
import { getProjects, type ProjectView as Project } from "@/lib/data";

export const metadata: Metadata = { title: "Projects" };

const types = Object.keys(typeLabel) as ProjectType[];
const singular: Record<ProjectType, string> = { house: "House", public: "Public building", stay: "Place to stay" };

function Filter({ href, label, count, active }: { href: string; label: string; count: number; active: boolean }) {
  return (
    <Link
      href={href}
      scroll={false}
      transitionTypes={["filter"]}
      aria-current={active ? "true" : undefined}
      className={`inline-flex min-h-11 items-baseline pt-3 ${active ? "link-strong" : "text-mute no-underline"}`}
    >
      {label}
      <sup className="relative -top-[0.7em] ml-0.5 inline-block align-baseline text-micro no-underline">{count}</sup>
    </Link>
  );
}

function Card({ project, tall, width }: { project: Project; tall: boolean; width: string }) {
  return (
    <Link href={`/projects/${project.slug}`} data-cursor-label={`${project.title} · ${project.year}`} className={`flex flex-col gap-4 no-underline ${width}`}>
      <ViewTransition name={`plate-${project.slug}`} share="plate" default="none">
        <Photo image={tall ? project.cover : project.hero} ratio={tall ? "4 / 5" : "3 / 2"} sizes="(min-width: 768px) 48vw, 100vw" />
      </ViewTransition>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
        <span className="text-title">{project.title}</span>
        <span className="text-small text-mute">
          {singular[project.type]}, {project.place}, {project.year}
        </span>
      </div>
    </Link>
  );
}

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const [{ type }, projects] = await Promise.all([searchParams, getProjects()]);
  const active = types.includes(type as ProjectType) ? (type as ProjectType) : undefined;
  const shown = active ? projects.filter((p) => p.type === active) : projects;
  const left = shown.filter((_, i) => i % 2 === 0);
  const right = shown.filter((_, i) => i % 2 === 1);
  // Alternate tall and wide frames; some cards hang narrower so the columns never line up.
  const shape = (i: number) => ({ tall: i % 3 !== 2, width: i % 3 === 1 ? "md:w-[76%]" : "w-full" });

  return (
    <div className="px-page">
      <TitleRise text="Projects" className="mt-[clamp(48px,6vw,100px)] mb-10 text-display">
        <sup className="ml-[0.1em] align-top text-[0.16em] tracking-normal">{shown.length}</sup>
      </TitleRise>

      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-y border-ink py-2">
        <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-x-7 text-[clamp(1.25rem,1.8vw,1.625rem)] tracking-[-0.015em]">
          <Filter href="/projects" label="All" count={projects.length} active={!active} />
          {types.map((t) => (
            <Filter key={t} href={`/projects?type=${t}`} label={typeLabel[t]} count={projects.filter((p) => p.type === t).length} active={active === t} />
          ))}
        </div>
        <a href="#list" className="inline-flex min-h-11 items-center text-ui text-mute no-underline">
          List
        </a>
      </div>

      <div className="grid-12 items-start gap-y-18 pt-16">
        <div className="col-span-12 flex flex-col gap-[clamp(72px,8vw,128px)] md:col-span-6">
          {left.map((p, i) => (
            <Card key={p.slug} project={p} {...shape(i * 2)} />
          ))}
        </div>
        <div className="col-span-12 flex flex-col items-end gap-[clamp(72px,8vw,128px)] md:col-span-6 md:pt-[clamp(0px,14vw,240px)]">
          {right.map((p, i) => (
            <Card key={p.slug} project={p} {...shape(i * 2 + 1)} />
          ))}
        </div>
      </div>

      <section id="list" aria-labelledby="every" className="flex flex-col gap-6 pt-section">
        <h2 id="every" className="text-headline">
          Every project.
        </h2>
        <ul className="border-t border-ink">
          {projects.map((p) => (
            <li key={p.slug} className="border-b border-rule">
              <Link
                href={`/projects/${p.slug}`}
                className="row-survey grid-12 items-baseline gap-y-1 py-5 no-underline hover:text-ink"
              >
                <span className="col-span-12 text-[clamp(1.5rem,2.4vw,2.25rem)] tracking-[-0.025em] md:col-span-6">{p.title}</span>
                <span className="col-span-4 text-[0.9375rem] text-mute md:col-span-2">{p.place}</span>
                <span className="col-span-4 text-[0.9375rem] text-mute md:col-span-2">{p.status}</span>
                <span className="col-span-4 text-right text-[0.9375rem] text-mute md:col-span-2">{p.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
