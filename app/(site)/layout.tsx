import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CursorChip } from "@/components/CursorChip";
import { SmoothScroll } from "@/components/SmoothScroll";
import { getMenuProps } from "@/lib/menu";
import { RevealObserver } from "@/components/RevealObserver";

// Public site chrome. The admin and sign-in pages have their own layout.
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Lets CSS hide reveal-on-scroll images only when the script that shows them will run. */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      <SiteHeader {...await getMenuProps()} />
      <main id="main">{children}</main>
      <SiteFooter />
      <SmoothScroll />
      <CursorChip />
      <RevealObserver />
    </>
  );
}
