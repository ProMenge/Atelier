"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { getLenis, setLenis } from "@/lib/lenis";

// MOTION Glide: light smooth scrolling on pointer devices; off with reduced motion.
export function SmoothScroll() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    if (reduce.matches || coarse.matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    setLenis(lenis);
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    const stop = () => {
      if (!reduce.matches) return;
      lenis.destroy();
      setLenis(null);
    };
    reduce.addEventListener("change", stop);
    return () => {
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change", stop);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Next resets the window scroll on navigation; keep Lenis's own position in step.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!window.location.hash) getLenis()?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
