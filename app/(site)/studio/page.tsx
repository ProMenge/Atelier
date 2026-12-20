import type { Metadata } from "next";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { Photo } from "@/components/Photo";
import { TitleRise } from "@/components/TitleRise";
import { associates, partners, practice, projects, recognition, services } from "@/lib/content";

export const metadata: Metadata = { title: "Studio" };

export default function StudioPage() {
  return (
    <div className="px-page">
      <TitleRise
        text="Eleven people, a few buildings at a time."
        className="mt-[clamp(48px,7vw,120px)] mb-[clamp(56px,6vw,96px)] max-w-[12ch] text-[clamp(2.5rem,9.4vw,9.25rem)] leading-[0.88] tracking-[-0.055em]"
      />

      <div className="grid-12 items-end gap-y-8">
        <figure className="col-span-12 flex flex-col gap-3 md:col-span-7">
          <Photo image="studio-interior" ratio="3 / 2" sizes="(min-width: 768px) 58vw, 100vw" preload />
          <figcaption className="text-small text-mute">The studio, a former cork warehouse by the Tagus.</figcaption>
        </figure>
        <div className="col-span-12 flex flex-col gap-6 pb-9 md:col-span-4 md:col-start-9">
          <p className="text-[clamp(1.375rem,1.9vw,1.75rem)] leading-[1.25] tracking-[-0.015em]">
            Inês Corbel and Tomas Ash founded the studio in 2011, after ten years of building other people&apos;s drawings.
          </p>
          <p className="text-body text-mute">
            A corbel is a stone that steps out to hold what is above it; ash is the timber we reach for first. The name
            joins the two things we care about most: how a building carries its weight, and what it is made of.
          </p>
        </div>
      </div>

      <section aria-label="The practice in numbers" className="grid-12 gap-y-10 pt-section">
        {practice.map((item) => (
          <div key={item.label} className="col-span-6 flex flex-col gap-2.5 border-t border-ink pt-5 md:col-span-3">
            {item.count ? (
              <CountUp value={item.value} className="text-[clamp(3.5rem,6vw,6rem)] leading-[0.9] tracking-[-0.05em]" />
            ) : (
              <span className="text-[clamp(3.5rem,6vw,6rem)] leading-[0.9] tracking-[-0.05em] tabular-nums">{item.value}</span>
            )}
            <span className="text-small text-mute">{item.label}</span>
          </div>
        ))}
      </section>

      <section aria-labelledby="people" className="flex flex-col gap-12 pt-section">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-ink pt-6">
          <h2 id="people" className="text-headline">
            People.
          </h2>
          <span className="text-small text-mute">Portraits are AI-generated; the people are fictional.</span>
        </div>
        <div className="grid-12 gap-y-14">
          {partners.map((p, i) => (
            <div key={p.name} className={`col-span-12 flex flex-col gap-3 md:col-span-5 ${i === 1 ? "md:col-start-7" : ""}`}>
              {p.portrait && <Photo image={p.portrait} ratio="4 / 5" sizes="(min-width: 768px) 40vw, 100vw" />}
              <span className="text-[clamp(1.75rem,2.4vw,2.25rem)] leading-none tracking-[-0.025em]">{p.name}</span>
              <span className="text-[0.9375rem] text-mute">
                {p.role}. {p.note}
              </span>
            </div>
          ))}
        </div>
        <ul className="border-t border-ink">
          {associates.map((a) => (
            <li key={a.name} className="grid-12 items-baseline gap-y-1 border-b border-rule py-4.5">
              <span className="col-span-12 text-[clamp(1.5rem,2.2vw,2rem)] tracking-[-0.02em] md:col-span-5">{a.name}</span>
              <span className="col-span-12 text-base text-mute md:col-span-3">{a.role}</span>
              <span className="col-span-12 text-base md:col-span-4">{a.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="services" className="flex flex-col gap-10 pt-section">
        <h2 id="services" className="text-headline">
          What we do.
        </h2>
        <ul className="border-t border-ink">
          {services.map((s) => (
            <li key={s.title} className="grid-12 items-baseline gap-y-2 border-b border-rule py-7">
              <span className="col-span-12 text-[clamp(2rem,3.6vw,3.5rem)] leading-none tracking-[-0.035em] md:col-span-5">{s.title}</span>
              <span className="col-span-12 max-w-[44ch] text-body text-mute md:col-span-6 md:col-start-7">{s.body}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="recognition" className="flex flex-col gap-10 pt-section">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="recognition" className="text-headline">
            Recognition.
          </h2>
          <span className="text-small text-mute">Fictional awards and publications.</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-ui">
            <thead>
              <tr className="border-b border-ink text-left text-small text-mute">
                <th scope="col" className="w-[10%] pb-2.5 font-normal">Year</th>
                <th scope="col" className="w-[40%] pb-2.5 font-normal">Recognition</th>
                <th scope="col" className="w-[24%] pb-2.5 font-normal">Project</th>
                <th scope="col" className="pb-2.5 font-normal">Publication</th>
              </tr>
            </thead>
            <tbody>
              {recognition.map((r) => (
                <tr key={r.title + r.year} className="border-b border-rule">
                  <td className="py-4 text-mute tabular-nums">{r.year}</td>
                  <td className="py-4 pr-4 text-[clamp(1.25rem,1.8vw,1.625rem)] tracking-[-0.015em]">{r.title}</td>
                  <td className="py-4 pr-4">
                    <Link href={`/projects/${r.project}`} className="link-survey">
                      {projects.find((p) => p.slug === r.project)?.title}
                    </Link>
                  </td>
                  <td className="py-4 text-mute">{r.publication}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
