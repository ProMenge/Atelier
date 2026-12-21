import { FooterCta } from "./FooterCta";
import { studio } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-14 px-page pt-section pb-7">
      <div className="grid-12 gap-y-8 border-t border-ink pt-8">
        <FooterCta email={studio.email} />
        <div className="col-span-12 flex flex-col text-ui leading-normal md:col-span-6 lg:col-span-3">
          <span className="text-small text-mute">Studio</span>
          {studio.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div className="col-span-12 flex flex-col items-start text-ui leading-normal md:col-span-6 lg:col-span-3">
          <span className="text-small text-mute">Write</span>
          <a href={`mailto:${studio.email}`} className="inline-flex min-h-11 items-center [overflow-wrap:anywhere] no-underline">
            {studio.email}
          </a>
          <span>{studio.phone}</span>
        </div>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-t border-rule pt-6">
        <p className="text-[clamp(2.25rem,6.4vw,6.5rem)] leading-[0.9] tracking-[-0.05em] whitespace-nowrap">
          {studio.coordinates}
        </p>
        <p className="max-w-[380px] text-small text-mute">
          The studio stands fourteen metres above the Tagus, on ground the river once covered. A portfolio concept:
          fictional studio, sample data, AI-generated photographs and portraits.{" "}
          {/* Plain link: /demo sets a cookie, so it must not be prefetched. */}
          <a href="/demo" className="inline-flex min-h-11 items-center text-ink underline underline-offset-4">
            Explore the admin as a guest
          </a>
        </p>
      </div>
    </footer>
  );
}
