"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/studio", label: "Studio" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Close on navigation; trap Escape; return focus to the Menu button.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    // Everything except the sheet becomes inert, so Tab stays inside the dialog.
    const wrap = wrapRef.current;
    const outside = [
      ...Array.from(document.body.children).filter((el) => el !== wrap),
      headerRef.current,
    ].filter(Boolean) as HTMLElement[];
    outside.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      outside.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      menuRef.current?.focus();
    };
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div ref={wrapRef} className="px-page">
      <header ref={headerRef} className="flex items-center justify-between gap-4 border-b border-rule py-2.5 text-ui">
        <Link href="/" className="inline-flex min-h-11 items-center font-medium no-underline">
          Corbel &amp; Ash
        </Link>
        <nav aria-label="Main" className="hidden gap-x-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={`inline-flex min-h-11 items-center ${isCurrent(item.href) ? "underline underline-offset-[6px]" : "no-underline"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          ref={menuRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-11 cursor-pointer items-center underline underline-offset-[6px] md:hidden"
        >
          Menu
        </button>
      </header>

      {open && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col gap-8 overflow-y-auto bg-paper px-page pt-2.5 pb-7"
        >
          <div className="flex items-center justify-between text-ui">
            <span className="inline-flex min-h-11 items-center font-medium">Corbel &amp; Ash</span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 cursor-pointer items-center underline underline-offset-[6px]"
            >
              Close
            </button>
          </div>
          {/* MOTION #11 Storeys: links rise one floor at a time. */}
          <nav aria-label="Main" className="flex flex-col border-t border-ink">
            {nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="flex min-h-19 animate-storey items-center border-b border-rule text-[3rem] tracking-[-0.04em] no-underline"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="mt-auto flex flex-col items-start text-small text-mute">
            Rua das Janelas 00, Lisbon
            <a href="mailto:studio@corbelash.example" className="inline-flex min-h-11 items-center text-ink">
              studio@corbelash.example
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
