import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { TitleRise } from "@/components/TitleRise";
import { CountUp } from "@/components/CountUp";
import { HorizontalGallery } from "@/components/HorizontalGallery";
import { Photo } from "@/components/Photo";
import { getNextProject, getProject, getProjects } from "@/lib/data";

// Pages for new projects render on first visit; the admin revalidates them on save.
export const revalidate = 3600;
export const generateStaticParams = async () => (await getProjects()).map((p) => ({ slug: p.slug }));

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = await getProject((await params).slug);
  return project ? { title: project.title, description: project.lead } : {};
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ProjectPage({ params }: Params) {
  const project = await getProject((await params).slug);
  if (!project) notFound();
  const [next, projects] = await Promise.all([getNextProject(project.slug), getProjects()]);
  const sheet: [string, string][] = [
    ["Location", `${project.place}, ${project.country}`],
    ["Status", `${project.status}, ${project.year}`],
    ["Programme", project.programme],
    ["Area", project.area],
    ...(project.plot ? ([["Plot", project.plot]] as [string, string][]) : []),
    ["Materials", project.materials],
    ["Team", project.team],
    ["Photography", "AI-generated for this concept"],
  ];
  const [first, ...rest] = project.story;
  const pair = project.gallery.filter((id) => id !== project.hero).slice(0, 2);
  const shown = new Set([project.hero.src, ...pair.map((im) => im.src)]);

  return (
    <article data-reading>
      <div className="px-page">
        <header className="grid-12 items-end gap-y-4 pt-[clamp(48px,6vw,100px)] pb-[clamp(32px,4vw,56px)]">
          <TitleRise text={`${project.title}.`} className="col-span-12 text-[clamp(3.5rem,9.4vw,9.5rem)] leading-[0.86] tracking-[-0.055em] md:col-span-9" />
          <p className="col-span-12 text-[clamp(2.5rem,5.6vw,5.5rem)] leading-[0.86] tracking-[-0.05em] text-mute md:col-span-3 md:text-right">
            {pad(project.number)}
            <span className="text-[0.4em] tracking-normal">/{pad(projects.length)}</span>
          </p>
        </header>
        <ViewTransition name={`plate-${project.slug}`} share="plate" default="none">
          <Photo image={project.hero} ratio="4 / 3" mdRatio="21 / 9" sizes="100vw" preload className="grain-drift" />
        </ViewTransition>

        <div className="grid-12 items-start gap-y-18 pt-[clamp(64px,7vw,112px)] pb-section">
          <aside className="col-span-12 flex flex-col gap-4 md:sticky md:top-6 md:col-span-4">
            <span className="text-small text-mute">Project sheet</span>
            <dl data-reveal="sheet" className="border-t border-ink">
              {sheet.map(([k, v], i) => {
                // Only plain areas count up ("1,860 m²"); years, plots and mixed figures stay as written.
                const area = k === "Area" ? /^([\d,]+) m²$/.exec(v) : null;
                return (
                  <div key={k} className="sheet-row grid grid-cols-4 items-baseline gap-x-4 py-3" style={{ ["--i" as string]: i }}>
                    <dt className="col-span-1 text-small text-mute md:max-lg:col-span-4">{k}</dt>
                    <dd className="col-span-3 text-lg leading-snug md:max-lg:col-span-4">
                      {area ? (
                        <>
                          <CountUp value={Number(area[1].replace(/,/g, ""))} /> m²
                        </>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </aside>

          <div className="col-span-12 flex flex-col gap-[clamp(48px,5vw,80px)] md:col-span-7 md:col-start-6">
            <p className="text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.22] tracking-[-0.015em]">{project.lead}</p>
            <Story {...first} />
            {pair.length === 2 && (
              <div className="flex flex-wrap items-end gap-6">
                <Photo reveal="left" image={pair[0]} ratio="4 / 5" sizes="(min-width: 768px) 32vw, 100vw" className="min-w-[240px] flex-[3_1_260px]" />
                <Photo reveal="right" image={pair[1]} ratio="4 / 5" sizes="(min-width: 768px) 22vw, 100vw" className="min-w-[200px] flex-[2_1_200px]" />
              </div>
            )}
            {rest.map((s) => (
              <Story key={s.heading} {...s} />
            ))}
            {project.plan && (
              <figure className="flex flex-col gap-3">
                <Photo image={project.plan} ratio="16 / 9" sizes="(min-width: 768px) 56vw, 100vw" contain className="border border-rule" />
                <figcaption className="text-small text-mute">Ground floor, 1:200.</figcaption>
              </figure>
            )}
          </div>
        </div>

      </div>
      {/* Photographs not shown above (cover, the wide frame, the band) travel sideways at the end. */}
      <HorizontalGallery
        label={`${project.title}: more photographs`}
        images={[project.cover, project.gallery[2], project.band].filter(
          (im, i, all): im is NonNullable<typeof im> =>
            !!im && !shown.has(im.src) && all.findIndex((o) => o?.src === im.src) === i,
        )}
      />
      <div className="px-page">
        <div className="grid-12 gap-y-3 py-[clamp(48px,5vw,80px)] text-[0.9375rem] text-mute">
          <span className="col-span-12 md:col-span-4">Credits</span>
          <p className="col-span-12 md:col-span-7 md:col-start-6">
            {project.credits} All names are fictional; photographs are AI-generated for this concept.
          </p>
        </div>

        <section aria-label="Next project" className="grid-12 items-end gap-y-8 border-t border-ink pt-8">
          <div className="col-span-12 flex flex-col items-start gap-6 md:col-span-5">
            <span className="text-small text-mute">
              Next project, {pad(next.number)}/{pad(projects.length)}
            </span>
            <Link href={`/projects/${next.slug}`} className="text-[clamp(3.5rem,7.4vw,7.5rem)] leading-[0.86] tracking-[-0.055em] no-underline">
              {next.title}.
            </Link>
            <Link href="/projects" className="link-strong inline-flex min-h-11 items-center text-xl">
              All projects
            </Link>
          </div>
          <Link href={`/projects/${next.slug}`} aria-hidden="true" tabIndex={-1} data-cursor-label={`Next: ${next.title}`} className="col-span-12 md:col-span-6 md:col-start-7">
            <Photo image={next.hero} ratio="4 / 3" sizes="(min-width: 768px) 48vw, 100vw" decorative />
          </Link>
        </section>
      </div>
    </article>
  );
}

function Story({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-[clamp(1.875rem,2.8vw,2.75rem)] leading-none tracking-[-0.03em]">{heading}</h2>
      <p className="max-w-[62ch] text-body">{body}</p>
    </div>
  );
}
