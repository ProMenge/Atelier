import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SmoothScroll } from "@/components/SmoothScroll";
import { getMenuProps } from "@/lib/menu";

// Public site chrome. The admin and sign-in pages have their own layout.
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader {...await getMenuProps()} />
      <main id="main">{children}</main>
      <SiteFooter />
      <SmoothScroll />
    </>
  );
}
