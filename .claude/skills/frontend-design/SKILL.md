---
name: frontend-design
description: Rules for building or restyling any page or component of the Corbel & Ash site. Use before writing UI code (pages, components, Tailwind tokens, motion).
---

1. Read `docs/DESIGN.md` first; tokens there are the only allowed values (via `@theme` in `app/globals.css`).
2. Plan before code: name the tokens the screen uses, sketch an ASCII wireframe for phone and desktop, and check it against the banned defaults in DESIGN.md §4. Rewrite anything that reads like a template.
3. Mobile-first. Every screen must work at 375 px, then 768, then 1440.
4. Images: `next/image` with `sizes` set, generated assets from `public/images/generated/` (see `art-direction/`). Hero uses `preload`; others lazy. Every image has alt text; captions are short sentences.
5. Motion: only the corbelled headline entrance and the cover→project View Transition (DESIGN.md §3). Respect `prefers-reduced-motion`.
6. Accessibility: real links and buttons, labels on inputs, 4.5:1 text contrast, visible focus (2 px Ink outline, offset 3 px), touch targets ≥ 44 px.
7. States: design loading, empty and error states for every data-driven view (admin included).
8. Build → screenshot at 375/768/1440 → compare with the design canvas → fix → remove one unnecessary element before calling it done. Then ask the `design-reviewer` agent for an independent pass.
