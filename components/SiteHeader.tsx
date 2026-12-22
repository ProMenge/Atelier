"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { getLenis } from "@/lib/lenis";
import type { Img } from "@/lib/images";

type Key = "projects" | "studio" | "approach" | "journal" | "contact";
type Item = { key: Key; href: string; label: string; count?: number; caption: string };

export type MenuProps = {
  counts: { projects: number; journal: number };
  previews: Record<Key, Img>;
  onSite: string;
};

const inline = [
  { href: "/projects", label: "Projects" },
  { href: "/studio", label: "Studio" },
  { href: "/approach", label: "Approach" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

/** MOTION #1 Compact Lintel: the header slides away on the way down and returns on any scroll up. */
function useHeaderHide(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let anchor = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const y = window.scrollY;
      if (y < 120) {
        el.dataset.hidden = "false";
        anchor = y;
      } else if (y > anchor + 8) {
        el.dataset.hidden = "true";
        anchor = y;
      } else if (y < anchor - 8) {
        el.dataset.hidden = "false";
        anchor = y;
      } else if (el.dataset.hidden === "true" ? y < anchor : y > anchor) {
        anchor = y; // keep the anchor at the turning point
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

export function SiteHeader({ counts, previews, onSite }: MenuProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const [mounted, setMounted] = useState(false); // preview photos load on first intent, never on page load
  const [active, setActive] = useState<Key>("projects");
  const [previous, setPrevious] = useState<Key | null>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inlineRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useHeaderHide(chromeRef);

  const items: Item[] = [
    { key: "projects", href: "/projects", label: "Projects", count: counts.projects, caption: "Casa Talude, Sintra" },
    { key: "studio", href: "/studio", label: "Studio", caption: "The studio by the Tagus" },
    { key: "approach", href: "/approach", label: "Approach", caption: "Models before renders" },
    { key: "journal", href: "/journal", label: "Journal", count: counts.journal, caption: "Lime samples on the bench" },
    { key: "contact", href: "/contact", label: "Contact", caption: "Rua das Janelas 00, Lisbon" },
  ];

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const show = useCallback(
    (key: Key) => {
      if (key === active) return;
      setPrevious(active);
      setActive(key);
    },
    [active],
  );

  // Close whenever the route changes (Back/Forward included).
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const chrome = chromeRef.current;
    if (chrome) chrome.dataset.open = String(open);
    if (!open) return;
    if (chrome) {
      chrome.dataset.hidden = "false";
      panelRef.current?.style.setProperty("--chrome-h", `${Math.round(chrome.getBoundingClientRect().bottom)}px`);
    }
    document.documentElement.style.overflow = "hidden";
    getLenis()?.stop();
    const outside = [document.getElementById("main"), document.querySelector("body > footer, #site-footer"), inlineRef.current].filter(
      Boolean,
    ) as HTMLElement[];
    outside.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab") return;
      // Keep focus inside the header and the panel: wrap at both ends instead of leaving the page.
      const sel = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
      const items = [...new Set([...(chrome?.querySelectorAll<HTMLElement>(sel) ?? []), ...(panelRef.current?.querySelectorAll<HTMLElement>(sel) ?? [])])].filter(
        (el) => !el.closest("[inert]") && el.getClientRects().length > 0,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      getLenis()?.start();
      outside.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      if (panelRef.current?.contains(document.activeElement)) toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <div ref={chromeRef} className="site-chrome sticky top-0 z-40 bg-paper px-page" data-hidden="false" data-open="false">
        <header className="flex items-center justify-between gap-4 border-b border-rule py-2.5 text-ui" style={{ viewTransitionName: "site-header" }}>
          <Link href="/" className="link-survey inline-flex min-h-11 items-center font-medium no-underline">
            Corbel &amp; Ash
          </Link>
          <div className="flex items-center gap-10">
            <nav ref={inlineRef} aria-label="Main" className="menu-inline hidden gap-x-8 lg:flex">
              {inline.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className={`link-survey inline-flex min-h-11 items-center no-underline ${isCurrent(item.href) ? "is-current" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close" : "Menu"}
              onPointerEnter={() => setMounted(true)}
              onFocus={() => setMounted(true)}
              onClick={(e) => {
                setMounted(true);
                setInstant(e.detail === 0);
                setOpen((o) => !o);
              }}
              className="menu-toggle inline-flex min-h-11 min-w-13 cursor-pointer items-center"
            >
              <span className="roll">
                <span aria-hidden="true">Menu</span>
                <span aria-hidden="true">Close</span>
              </span>
            </button>
          </div>
        </header>
        {/* Extras #20: reading progress, shown only on pages that mark an article data-reading (CSS only). */}
        <span className="reading-progress" aria-hidden="true" />
      </div>

      <div
        ref={panelRef}
        id="site-menu"
        className="menu-panel fixed inset-0 z-30 overflow-y-auto bg-paper px-page pt-[calc(var(--chrome-h,6.5rem))] pb-7"
        data-open={open}
        data-instant={instant}
        data-lenis-prevent
      >
        <div className="grid-12 min-h-full content-between gap-y-10">
          <nav aria-label="Menu" className="menu-links col-span-12 mt-6 border-t border-ink lg:col-span-7">
            {items.map((item, i) => (
              <Link
                key={item.key}
                href={item.href}
                transitionTypes={["from-menu"]}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                onPointerEnter={() => {
                  window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(() => show(item.key), 60);
                }}
                onFocus={() => show(item.key)}
                onNavigate={() => startTransition(() => setOpen(false))}
                onClick={(e) => {
                  if (isCurrent(item.href) && pathname === item.href) {
                    e.preventDefault();
                    setOpen(false);
                  }
                }}
                className="block border-b border-rule no-underline"
                style={{ ["--i" as string]: i }}
              >
                <span className="block overflow-hidden pt-1.5 pb-2.5 -mb-1.5 lg:pb-4 lg:-mb-2.5">
                  <span className="menu-line flex items-baseline gap-5 lg:gap-7">
                    <span className="w-7 shrink-0 text-small text-mute">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`text-[clamp(3rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.05em] ${isCurrent(item.href) ? "underline decoration-2 underline-offset-[0.12em]" : ""}`}>
                      {item.label}
                      {item.count ? <sup className="ml-1.5 inline-block align-top text-base tracking-normal">{item.count}</sup> : null}
                    </span>
                  </span>
                </span>
              </Link>
            ))}
          </nav>

          <div aria-hidden="true" className="menu-preview col-span-3 col-start-10 mt-6 hidden flex-col gap-2.5 lg:flex">
            <div className="menu-plate relative aspect-[4/5] overflow-hidden bg-rule">
              {mounted &&
                items.map((item) => (
                  <div
                    key={item.key}
                    className="menu-layer absolute inset-0"
                    data-state={item.key === active ? "active" : item.key === previous ? "previous" : "idle"}
                  >
                    <Photo image={previews[item.key]} ratio="4 / 5" sizes="(min-width: 1024px) 24vw, 0px" decorative />
                  </div>
                ))}
            </div>
            <p className="text-small text-mute">{items.find((i) => i.key === active)?.caption}</p>
          </div>

          <div className="menu-band col-span-12 grid-12 gap-y-4 border-t border-rule pt-5 text-base">
            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <span className="block text-small text-mute">Write</span>
              <a href="mailto:studio@corbelash.example" className="inline-flex min-h-11 items-center">
                studio@corbelash.example
              </a>
            </div>
            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <span className="block text-small text-mute">Visit</span>
              <span className="inline-flex min-h-11 items-center">Rua das Janelas 00, Lisbon</span>
            </div>
            <div className="col-span-6 hidden sm:block lg:col-span-3">
              <span className="block text-small text-mute">Now on site</span>
              <Link href="/#on-site" transitionTypes={["from-menu"]} onNavigate={() => startTransition(() => setOpen(false))} className="inline-flex min-h-11 items-center">
                {onSite}
              </Link>
            </div>
            <p className="col-span-12 self-center text-small text-mute sm:col-span-6 lg:col-span-3">
              Fictional studio. Sample data. Images are AI-generated.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
