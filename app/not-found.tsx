import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
    <SiteHeader />
    <main id="main" className="px-page pt-[clamp(48px,7vw,120px)]">
      <h1 className="max-w-[12ch] text-statement">Nothing was built here.</h1>
      <Link href="/" className="link-strong mt-10 inline-flex min-h-11 items-center text-xl">
        Back to the home page
      </Link>
    </main>
    <SiteFooter />
    </>
  );
}
