import Link from "next/link";
import { CorbelHeading } from "@/components/CorbelHeading";
import { Photo } from "@/components/Photo";
import { formatDay, formatMonth, onSite, stages } from "@/lib/content";
import { getJournal, getProjects, type ProjectView } from "@/lib/data";

export const revalidate = 3600;

// Home: statement, hero (first project), intro, the next four projects hung on the 12-col grid
// (spans 7 · 5 · 6 · 12; wide frames use the hero image, tall ones the cover), ink band, journal.
const slots = [
  { col: "md:col-start-1 md:col-span-7", ratio: "3 / 2", sizes: "(min-width: 768px) 58vw, 100vw" },
  { col: "md:col-start-8 md:col-span-5", ratio: "4 / 5", sizes: "(min-width: 768px) 41vw, 100vw" },
  { col: "md:col-start-2 md:col-span-6", ratio: "4 / 5", sizes: "(min-width: 768px) 50vw, 100vw" },
  { col: "md:col-start-1 md:col-span-12", ratio: "21 / 9", sizes: "100vw" },
];

function ProjectCaption({ project }: { project: ProjectView }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
      <span className="text-title">{project.title}</span>
      <span className="text-small text-mute">
        {project.place}, {project.country}, {project.year}
      </span>
    </div>
  );
}

export default async function Home() {
  const [projects, journal] = await Promise.all([getProjects(), getJournal()]);
  const [hero, ...rest] = projects;
  const hung = rest.slice(0, slots.length);
  if (!hero) return null;
  return (
    <>
      <div className="px-page">
        <CorbelHeading
          lines={["We build on", "what the ground", "already holds."]}
          className="mt-[clamp(48px,7vw,120px)] mb-[clamp(40px,5vw,80px)] text-statement font-normal"
        />
      </div>

      <figure>
        <div className="relative overflow-hidden">
          <Photo image={hero.hero} ratio="4 / 5" mdRatio="21 / 10" sizes="100vw" preload className="grain-drift" />
          <div className="first-light" aria-hidden="true" />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-x-6 px-page pt-1 text-small text-mute">
          <span>
            {hero.title}, {hero.place}, {hero.year}.
          </span>
          <Link href={`/projects/${hero.slug}`} className="inline-flex min-h-11 items-center text-ui text-ink underline underline-offset-[5px]">
            See the house
          </Link>
        </figcaption>
      </figure>

      <div className="px-page">
        <section className="grid-12 gap-y-6 py-section">
          <p className="col-span-12 text-small text-mute md:col-span-3">
            Architecture and interiors.
            <br />
            Lisbon, since 2011.
          </p>
          <div className="col-span-12 flex flex-col items-start gap-6 md:col-span-8 md:col-start-5">
            <p className="text-[clamp(1.625rem,2.6vw,2.5rem)] leading-[1.18] tracking-[-0.02em]">
              Houses, libraries and places to stay, cut into their ground and built from three or four honest materials.
              We take on few commissions so a partner can lead each one from the first site visit to the last coat of
              lime.
            </p>
            <Link href="/studio" className="link-strong inline-flex min-h-11 items-center text-xl">
              About the studio
            </Link>
          </div>
        </section>

        <section aria-labelledby="selected" className="flex flex-col gap-14 pb-section">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink pt-6">
            <h2 id="selected" className="text-headline">
              Selected projects.
            </h2>
            <Link href="/projects" className="link-strong inline-flex min-h-11 items-center text-xl">
              All {projects.length}
            </Link>
          </div>
          <div className="grid-12 gap-y-[clamp(72px,9vw,140px)]">
            {hung.map((project, i) => {
              const { col, ratio, sizes } = slots[i];
              return (
                <Link key={project.slug} href={`/projects/${project.slug}`} data-cursor-label={`${project.title} · ${project.year}`} className={`col-span-12 flex flex-col gap-4 no-underline ${col}`}>
                  <Photo image={ratio === "4 / 5" ? project.cover : project.hero} ratio={ratio === "21 / 9" ? "3 / 2" : ratio} mdRatio={ratio} sizes={sizes} />
                  <ProjectCaption project={project} />
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <section className="on-ink bg-ink px-page py-section text-paper">
        <CorbelHeading
          as="p"
          step="6vw"
          animate={false}
          lines={["Six to eight buildings", "a year, each one led", "by a partner from first", "visit to handover."]}
          className="text-[clamp(1.75rem,6.6vw,6.5rem)] leading-[0.95] tracking-[-0.045em]"
        />
      </section>

      <div className="px-page">
        <section id="on-site" aria-labelledby="on-site-title" className="grid-12 scroll-mt-24 gap-y-8 pt-section">
          <div className="col-span-12 flex flex-col items-start gap-4 md:col-span-3">
            <h2 id="on-site-title" className="text-headline">
              Now on site.
            </h2>
            <Link href="/approach" className="link-strong inline-flex min-h-11 items-center text-xl">
              How we build
            </Link>
          </div>
          <ul className="col-span-12 border-t border-ink md:col-span-9 md:col-start-4">
            {onSite.map((site, n) => (
              <li key={site.title} className="grid-12 items-start gap-y-5 border-b border-rule py-8">
                <Photo
                  image={site.image}
                  ratio="3 / 2"
                  reveal={n % 2 ? "right" : "left"}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="col-span-12 md:col-span-4"
                />
                <div className="col-span-12 flex flex-col gap-6 md:col-span-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-title">{site.title}</span>
                    <span className="text-small text-mute">
                      {site.kind}, {site.place} · completion {site.completion}
                    </span>
                  </div>
                  <div role="img" aria-label={`Stage ${site.stage} of 5: ${stages[site.stage - 1].short}`} className="flex flex-col gap-2">
                    <div data-reveal="bar" className="flex gap-1">
                      {stages.map((stage, i) =>
                        i < site.stage ? (
                          <span key={stage.short} data-filled className="h-1.5 flex-1 bg-ink" style={{ ["--i" as string]: i }} />
                        ) : (
                          <span key={stage.short} className="h-1.5 flex-1 bg-rule" />
                        ),
                      )}
                    </div>
                    <div aria-hidden="true" className="flex gap-1">
                      {stages.map((stage, i) => (
                        <span key={stage.short} className={`flex-1 text-micro leading-tight ${i === site.stage - 1 ? "text-ink" : "text-mute"}`}>
                          {stage.short}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="col-span-12 flex flex-col gap-2 md:col-span-4">
                  <p className="text-[1.125rem] leading-[1.45]">{site.note}</p>
                  <span className="text-small text-mute">Last visit: {formatDay(site.lastVisit)}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="px-page">
        <section aria-labelledby="journal" className="grid-12 gap-y-8 pt-section">
          <div className="col-span-12 flex flex-col items-start gap-4 md:col-span-4">
            <h2 id="journal" className="text-headline">
              Journal.
            </h2>
            <Link href="/journal" className="link-strong inline-flex min-h-11 items-center text-xl">
              All entries
            </Link>
          </div>
          <ul className="col-span-12 border-t border-ink md:col-span-8 md:col-start-5">
            {journal.slice(0, 3).map((entry) => (
              <li key={entry.slug} className="border-b border-rule">
                <Link href={`/journal/${entry.slug}`} className="flex items-center gap-6 py-5 no-underline">
                  <Photo image={entry.image} ratio="3 / 2" sizes="132px" decorative className="w-[clamp(84px,10vw,132px)] shrink-0" />
                  <span className="flex-1 text-[clamp(1.375rem,2.2vw,2rem)] leading-[1.1] tracking-[-0.02em]">
                    {entry.title.replace(/\.$/, "")}
                  </span>
                  <span className="shrink-0 text-small text-mute">{formatMonth(entry.date, "short")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
