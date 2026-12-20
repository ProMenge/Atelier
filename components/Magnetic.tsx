"use client";

import { useEffect } from "react";

// MOTION Extras #19 Magnetic buttons. Elements marked data-magnetic lean toward a nearby pointer, at most
// 12 px, and settle back when it leaves. One pointer listener for the whole site; mouse only, off with
// reduced motion. Uses the `translate` property so it never fights an element's own transform.
const MAX = 12;
const REACH = 64; // px beyond the element's edge where the pull starts

export function Magnetic() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const state = new Map<HTMLElement, { x: number; y: number; tx: number; ty: number }>();
    let px = -1e4, py = -1e4, raf = 0;

    const frame = () => {
      raf = 0;
      let moving = false;
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = px - cx, dy = py - cy;
        const near = Math.abs(dx) < r.width / 2 + REACH && Math.abs(dy) < r.height / 2 + REACH;
        const s = state.get(el) ?? { x: 0, y: 0, tx: 0, ty: 0 };
        s.tx = near ? Math.max(-MAX, Math.min(MAX, dx * 0.22)) : 0;
        s.ty = near ? Math.max(-MAX, Math.min(MAX, dy * 0.3)) : 0;
        s.x += (s.tx - s.x) * 0.2;
        s.y += (s.ty - s.y) * 0.2;
        if (Math.abs(s.tx - s.x) < 0.1 && Math.abs(s.ty - s.y) < 0.1) {
          s.x = s.tx; // settle exactly, so a released button has no leftover offset
          s.y = s.ty;
        } else moving = true;
        el.style.translate = Math.abs(s.x) < 0.05 && Math.abs(s.y) < 0.05 ? "" : `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        state.set(el, s);
      });
      if (moving) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      px = py = -1e4;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      state.forEach((_, el) => (el.style.translate = ""));
    };
  }, []);
  return null;
}
