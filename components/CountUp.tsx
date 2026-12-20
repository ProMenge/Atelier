"use client";

import { useEffect, useRef } from "react";

// MOTION #12 Spec Tally: the figure counts up once, 700 ms, when it comes on screen.
// The real value is in the page for screen readers and search; the counting copy is hidden from them.
const fmt = new Intl.NumberFormat("en-GB");

export function CountUp({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return; // already on screen: leave it
    const shown = el.querySelector<HTMLSpanElement>("[data-count]")!;
    shown.textContent = "0";
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 700);
        const eased = 1 - Math.pow(1 - t, 3);
        shown.textContent = fmt.format(Math.round(value * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    el.addEventListener("reveal", run, { once: true });
    return () => {
      el.removeEventListener("reveal", run);
      cancelAnimationFrame(frame);
      shown.textContent = fmt.format(value);
    };
  }, [value]);
  return (
    <span ref={ref} data-reveal="count" className={`tabular-nums ${className}`}>
      <span className="sr-only">{fmt.format(value)}</span>
      <span aria-hidden="true" data-count>
        {fmt.format(value)}
      </span>
    </span>
  );
}
