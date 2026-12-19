# Corbel & Ash — design system (v1, pending approval)

Visual direction canvas: https://claude.ai/artifact/1f17K1Gw9WiNrLP6YeGo19 (private to the owner).

## 1. Reference analysis (7 Refero style pages, brands intentionally not named)

| Pattern seen | Why it works | Our version |
|---|---|---|
| Near-achromatic UI; photography is the only colour (6 of 7) | Lets buildings carry the page | Warm neutral ground, one mineral accent used as line/hover only |
| One grotesque at monumental size, line-height 0.8–0.9, negative tracking | Type reads as structure, like a monograph cover | Inter Tight 300 at up to 196 px, −4.5 % |
| Literary serif for long reading (2 of 7) | Separates "statement" from "reading" voice | Newsreader for body, captions and quotes |
| Full-bleed, unframed, square-cornered photos | Feels like print, not a SaaS card | 0 radius, no overlays, text never on top of a photo |
| Hairlines and whitespace instead of shadows/cards | Calm, architectural | 1 px rules, no shadows |
| Outlined or no buttons; text links | Restraint signals confidence | Ink outline + one filled Ink button per page |
| Almost no motion documented | — | We add: curtain reveal, View-Transition morph grid→project |

Never copied: logos, copy, photos, licensed typefaces, any source's signature accent colour.

## 2. Tokens

Colour — Limewash `#F3F0E9` (canvas) · Paper `#FBFAF6` · Putty `#E3DDD0` · Hairline `#D4CEC2` · Ink `#1B1A17` · Graphite `#5F5B53` (5.9:1) · Basalt `#1F1E1B` (footer; text `#F3F0E9`/`#A9A397`) · Oxide `#9A4A2C` (accent, never a fill).

Type — Display Inter Tight 300 168/0.86/−4.5 % · H1 96/0.95/−3 % · H2 56/1.0/−2 % · H3 28/1.15 · Body Newsreader 20/1.55 · UI Inter Tight 15/1.5 · Data IBM Plex Mono 12 · Caption Newsreader italic 15.

Space — 8 px base; 12 cols, 24 px gutter; margins 20 (phone) / 48 (desktop); max 1440; sections 120–160 desktop, 72 phone. Radius 0 everywhere.

Motion — curtain reveal (clip-path, 900 ms, cubic-bezier(.2,.7,.1,1)); grid→project morph (View Transitions, 600 ms); image hover scale 1.03 over 1.2 s; all reduced to ≤150 ms fades under `prefers-reduced-motion`.

## 3. Banned defaults (from Anthropic's frontend-design skill, adapted)

- SaaS card kits: identical rounded cards, shadows, gradient washes, icon-in-circle feature rows.
- Fade-and-slide-up on every section; spend motion on the hero and the project transition only.
- Tracked all-caps eyebrows on every block, middle-dot meta strings everywhere, arrows appended to every link.
- Generic stacks (Inter/Roboto as the only voice, purple/indigo accents, centered hero + three-card row).
- Grey placeholder boxes in shipped pages: every image slot gets a generated image.

## 4. Open decision for v1.1

v1 leans on cream + terracotta-ish accent + hairlines, which the frontend-design skill flags as a common
"tasteful default". Proposed fixes, awaiting the owner's choice:
- Cut the template chrome: sentence-case labels instead of tracked caps, mono only for data, no arrows on links.
- Cooler, more mineral ground (plaster grey) and drop the chromatic accent, or keep warmth and drop the hairline grid in favour of image-led composition.
- Spend boldness in one place: the masthead wordmark over the full-bleed hero.
