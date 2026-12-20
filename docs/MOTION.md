# Corbel & Ash — motion system (as built)

The energy of the best architecture sites, expressed through our own concept: corbels, timber, low light,
section drawings and survey marks. Everything below is shipped; the canvas boards "v4" and "06 — Extras"
show each effect.

## Rules
- Animate only `transform`/`translate`/`scale`, `opacity` and `clip-path`. Never hide the LCP image: hero
  effects are overlays or a drift inside the frame.
- Curves: `--ease-out: cubic-bezier(.2,.7,0,1)`, `--ease-inout: cubic-bezier(.65,0,.35,1)`.
- Reduced motion: the global block collapses CSS durations and turns view transitions off; every script
  animation checks `prefers-reduced-motion` itself; the preloader and First Light are skipped.
- CSS first. Scripts only where CSS cannot do it: header hide, menu state, one IntersectionObserver,
  count-up, the index slot, the cursor label and magnetic buttons (≈ 4 kB gz in total, no animation library).
- At most two scroll-linked effects per page (Grain Drift, reading progress / horizontal gallery).
- One IntersectionObserver for the whole site (`RevealObserver`, sets `data-in` once). One scroll listener (Lenis).
- CSP: scripts write `element.style` only; view-transition CSS lives in the stylesheet.

## Effects
| # | Name | Where | What | Timing | Code |
|---|---|---|---|---|---|
| 1 | Compact Lintel | all pages | header hides on scroll down, returns on scroll up | 400 / 300 ms | `SiteHeader` `useHeaderHide` |
| 2 | Elevation | menu | full panel opens from the header, ink line, preview plate | 560 open, 320 close | `SiteHeader`, `.menu-panel` |
| 3 | Toggle roll | Menu/Close | two stacked words roll | 300 ms | `.roll` |
| 4 | Storeys | menu links | links rise one by one | 560 ms, 60 ms stagger | `.menu-link` |
| 5 | Preview wipe | menu (desktop) | hovered item's photo wipes in | 450 ms | `.menu-plate` |
| 6 | Section Cut | route change | the new page is cut in from the top over the old one; header stays | 520 ms | `app/(site)/template.tsx` |
| 7 | Shared Plate | card → project | cover morphs into the hero (replaces the cut on those links) | 550 ms | `ViewTransition name="plate-…"` |
| 8 | Survey Line | links, list rows | underline draws like a dimension line; rows fill with stone and shift | 280 / 320 ms | `link-survey`, `.row-survey` |
| 9 | Cantilever | non-hero photos | photo extends from its anchored edge | 800 ms, once | `Photo reveal` |
| 10 | Title rise | every H1 | letters (or lines on the home page) rise out of a mask | ≤ 700 ms | `TitleRise`, `CorbelHeading` |
| 11 | Spec Tally | project sheet, studio numbers, stage bars | rules draw, rows rise, areas count up | 700 ms | `.sheet-row`, `CountUp` |
| 12 | Grain Drift | home and project heroes | photo drifts −4 % → 4 % inside its frame with scroll | scroll-linked | `.grain-drift` |
| 13 | Plan Trace (calm) | /projects list | a fixed 4:5 slot beside the list shows the hovered project | 300 / 450 ms | `IndexList` |
| 14 | Glide | desktop | Lenis smooth scroll | — | `SmoothScroll` |

### Extras (brought back on request)
| # | Name | Where | What | Notes |
|---|---|---|---|---|
| 15 | Preloader | first page of a visit | ink sheet: the name rises, a line draws with a count to 100, the sheet lifts | 1.4 s, CSS only, never takes clicks, says "fictional studio"; `html.seen` skips it |
| 16 | First Light | home hero | a band of low sun crosses the photo as the sheet lifts | opacity overlay, no blend mode, once per visit |
| 17 | North Point cursor | desktop | plan north-arrow cursor (stone/ink, halves swap over links, ink when pressed) + a project label chip | native SVG cursors in `public/cursors`; `CursorChip` |
| 18 | Magnetic buttons | Send enquiry, Start a conversation | lean toward the pointer, max 12 px | `data-magnetic`, `Magnetic` |
| 19 | Reading progress | project and journal pages | 2 px ink line on the header's bottom edge; stays visible when the header hides | CSS scroll timeline, `data-reading` |
| 20 | Horizontal gallery | end of each project | photos travel sideways at the page's own scroll speed | CSS view timeline; swipeable row on phones and with reduced motion |

## Not built
WebGL · blur or scaling of the page behind the menu · Back/Forward animation (browsers never run view
transitions on history navigation) · Sundial · footer curtain and odometer.
