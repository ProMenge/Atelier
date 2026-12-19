"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// MOTION #12 Glide: light smooth scrolling on pointer devices; off with reduced motion.
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    if (reduce.matches || coarse.matches) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    const stop = () => reduce.matches && lenis.destroy();
    reduce.addEventListener("change", stop);
    return () => {
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change", stop);
      lenis.destroy();
    };
  }, []);
  return null;
}
