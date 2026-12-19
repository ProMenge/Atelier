# Corbel & Ash — motion system (proposal, pending approval)

Goal: the energy of the best architecture sites (reference studied: a GSAP + three.js studio site with smooth scroll,
custom page transitions and a WebGL project ring), expressed through our own concept: corbels, timber, light, section drawings.

## Rules
- Animate only `transform`, `opacity`, `clip-path`. Never hide the LCP image; effects sit on overlays.
- Curves (ours): `--ease-out: cubic-bezier(.2,.7,0,1)`, `--ease-inout: cubic-bezier(.65,0,.35,1)`.
- `prefers-reduced-motion: reduce` → final state, ≤150 ms fades, no smooth scroll, no parallax.
- No WebGL, no custom cursor. ≤ ~6 scroll-linked effects active at once. `will-change` only while animating.
- CSP: animation libs write `element.style` (allowed); View Transition CSS lives in the stylesheet; any head script carries the nonce.

## Stack
CSS first (keyframes, View Transitions, scroll-driven animations under `@supports`, IntersectionObserver) ·
Motion (motion.dev, MIT) for React timelines · Lenis (MIT) for desktop smooth scroll ·
GSAP + ScrollTrigger optional (free incl. commercial since Apr 2025) only if scrubbing needs it.

## Animations (★ = hero moment)
| # | Name | Where | What | Timing |
|---|---|---|---|---|
| 1★ | Corbel Rise | every H1 | lines rise out of a mask and slide to their stepped offset, one by one | 900 ms, 90 ms stagger |
| 2★ | First Light | home hero | a soft band of light sweeps across the photo once, like low sun on a façade | 1.6 s |
| 3★ | Section Cut | route change | a 1 px ink line sweeps down; old page clipped above it, new page revealed below | 650 ms |
| 4★ | Shared Plate | project card → project page | cover photo morphs into the project hero | 550 ms |
| 5 | Cantilever | hung images | image extends out from its anchored edge (clip-path + 24 px travel) | 800 ms, once |
| 6 | Grain Drift | large images | ±5 % drift inside the frame while scrolling | scroll-linked |
| 7 | Spec Tally | project facts | rules draw in, numbers (m², year) count up | 700 ms |
| 8 | Survey Line | text links | underline draws like a dimension line, end ticks appear last | 280 / 180 ms |
| 9 | Plan Trace | projects list view | hovering a row shows the photo and traces the plan drawing | 900 ms |
| 10 | Sundial | studio feature image | a soft shadow slowly rotates with scroll | scroll-linked |
| 11 | Storeys | mobile menu | links stack up like floors | 420 ms, 40 ms stagger |
| 12 | Glide | desktop | Lenis smooth scroll, lerp ≈ 0.1 | — |

## Not to copy from the reference
WebGL thumbnail ring with orbiting labels · black slab behind headlines / word-swap preloader · "Loading (n)" counter ·
grey-to-ink paragraph reveal · "+" suffix labels · their easing curves and scroll lerp · dot cursor.
