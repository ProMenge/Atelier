import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CursorChip } from "@/components/CursorChip";
import { Magnetic } from "@/components/Magnetic";
import { SmoothScroll } from "@/components/SmoothScroll";
import { getMenuProps } from "@/lib/menu";
import { RevealObserver } from "@/components/RevealObserver";
import { Preloader } from "@/components/Preloader";

const SETUP = `(function(){var h=document.documentElement;h.classList.add('js');try{if(sessionStorage.getItem('ca-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('seen')}else{sessionStorage.setItem('ca-seen','1')}}catch(e){h.classList.add('seen')}})()`;

// Public site chrome. The admin and sign-in pages have their own layout.
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* "js": CSS may hide reveal-on-scroll images, because the script that shows them will run.
          "seen": not the first page of this visit (or reduced motion), so no preloader and no First Light. */}
      <script dangerouslySetInnerHTML={{ __html: SETUP }} />
      <Preloader />
      <SiteHeader {...await getMenuProps()} />
      <main id="main">{children}</main>
      <SiteFooter />
      <SmoothScroll />
      <CursorChip />
      <Magnetic />
      <RevealObserver />
    </>
  );
}
