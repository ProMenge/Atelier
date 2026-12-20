import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { TitleRise } from "@/components/TitleRise";
import { stages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Approach",
  description: "How the fictional studio Corbel & Ash builds: five habits, the same on every project.",
};

const frames = ["3 / 2", "4 / 5", "3 / 2", "16 / 9", "4 / 5"];

export default function ApproachPage() {
  return (
    <div className="px-page">
      <TitleRise text="How we build." className="mt-[clamp(48px,7vw,120px)] mb-[clamp(40px,5vw,72px)] text-display" />
      <p className="mb-[clamp(72px,8vw,128px)] max-w-[30ch] text-lead">
        Five habits, the same on every project, from a small house on a marsh to a public library on a quay.
      </p>

      <ol>
        {stages.map((stage, i) => {
          const even = i % 2 === 0;
          const tall = frames[i] === "4 / 5";
          return (
            <li key={stage.title} className="grid-12 items-start gap-y-8 border-t border-ink pt-8 pb-[clamp(72px,8vw,128px)]">
              <div className={`col-span-12 flex flex-col gap-5 md:col-span-5 ${even ? "" : "md:order-2 md:col-start-8"}`}>
                <span aria-hidden="true" className="text-[clamp(4rem,8vw,8rem)] leading-[0.8] tracking-[-0.06em] text-mute">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.95] tracking-[-0.04em]">
                  <span className="sr-only">{i + 1}. </span>
                  {stage.title}
                </h2>
                <p className="max-w-[44ch] text-body text-mute">{stage.body}</p>
              </div>
              <div
                className={`col-span-12 ${
                  even ? (tall ? "md:col-span-5 md:col-start-8" : "md:col-span-6 md:col-start-7") : tall ? "md:col-span-5 md:order-1" : "md:col-span-6 md:order-1"
                }`}
              >
                <Photo
                  image={stage.image}
                  ratio={frames[i]}
                  contain={stage.image === "talude-plan"}
                  className={stage.image === "talude-plan" ? "border border-rule" : ""}
                  reveal={even ? "right" : "left"}
                  sizes="(min-width: 768px) 46vw, 100vw"
                />
              </div>
            </li>
          );
        })}
      </ol>

      <section aria-labelledby="first-meeting" className="grid-12 gap-y-6 border-t border-ink pt-8">
        <h2 id="first-meeting" className="col-span-12 text-headline md:col-span-6">
          What a first meeting looks like.
        </h2>
        <div className="col-span-12 flex flex-col gap-5 text-body md:col-span-5 md:col-start-8">
          <p>Two hours at the long table, around a model of your site.</p>
          <p>A partner, the architect who would lead the project, and you.</p>
          <p>No fee and no drawings yet: only whether we are right for each other.</p>
          <Link href="/contact" data-magnetic className="link-strong inline-flex min-h-11 items-center self-start text-[1.375rem]">
            Start a conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
