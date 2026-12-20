"use client";

import { useEffect } from "react";

// MOTION #10 Cantilever and #12 Spec Tally: one IntersectionObserver for the whole site.
// Each [data-reveal] gets data-in once, when a fifth of it is on screen, then is let go.
// Pages stream in after the layout, so new content is picked up as it is added.
export function RevealObserver() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = (el: HTMLElement) => {
      el.dataset.in = "";
      el.dispatchEvent(new CustomEvent("reveal"));
    };
    const io =
      reduce || !("IntersectionObserver" in window)
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                show(entry.target as HTMLElement);
                io?.unobserve(entry.target);
              }
            },
            { threshold: 0.2 },
          );
    const scan = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => (io ? io.observe(el) : show(el)));
    scan(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof HTMLElement && (n.matches("[data-reveal]:not([data-in])") ? scan(n.parentElement ?? n) : scan(n)));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
    };
  }, []);
  return null;
}
