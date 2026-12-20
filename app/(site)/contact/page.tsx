import type { Metadata } from "next";
import { TitleRise } from "@/components/TitleRise";
import { studio } from "@/lib/content";
import { EnquiryForm } from "./EnquiryForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="px-page">
      <TitleRise
        text="Tell us about the ground you want to build on."
        className="mt-[clamp(48px,7vw,120px)] mb-[clamp(56px,6vw,96px)] max-w-[14ch] text-[clamp(2.5rem,8.4vw,8.25rem)] leading-[0.88] tracking-[-0.055em]"
      />
      <div className="grid-12 items-start gap-y-18 border-t border-ink pt-8">
        <div className="col-span-12 flex flex-col gap-8 md:col-span-4">
          <p className="text-lg text-mute">
            Where the site is, who will use the building, and roughly when you hope to start. A partner replies within five
            working days.
          </p>
          <dl className="flex flex-col gap-5">
            {[
              ["Write", studio.email],
              ["Visit", `${studio.address[0]}, Lisbon`],
              ["Hours", studio.hours],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-small text-mute">{k}</dt>
                <dd className="mt-1 text-[1.375rem] tracking-[-0.01em]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <EnquiryForm siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""} />
      </div>
    </div>
  );
}
