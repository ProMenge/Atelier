"use client";

import { useEffect, useRef } from "react";

// North Point cursor (MOTION Extras): the pointer itself is a native CSS cursor (see globals.css),
// so it never lags. This component only adds two things on fine pointers:
// - html.is-pressed while a button is held (the arrow fills with ink);
// - a tracing-paper chip that trails the pointer over anything with data-cursor-label.
export function CursorChip() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const chip = ref.current;
    if (!chip) return;
    const root = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;

    const draw = () => {
      cx += (x - cx) * (still ? 1 : 0.3);
      cy += (y - cy) * (still ? 1 : 0.3);
      chip.style.transform = `translate3d(${cx + 18}px, ${cy + 20}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(draw) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor-label]");
      const label = target?.dataset.cursorLabel ?? "";
      if (label && chip.textContent !== label) chip.textContent = label;
      if (label && chip.dataset.on !== "true") {
        cx = x;
        cy = y;
      }
      chip.dataset.on = String(!!label);
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onDown = () => root.classList.add("is-pressed");
    const onUp = () => root.classList.remove("is-pressed");
    const onLeave = () => (chip.dataset.on = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("blur", onUp);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onUp);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("is-pressed");
    };
  }, []);

  return <div ref={ref} className="cursor-chip" data-on="false" aria-hidden="true" />;
}
