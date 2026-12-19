# Corbel & Ash — design system (v2, pending approval)

Visual direction canvas: https://claude.ai/artifact/1f17K1Gw9WiNrLP6YeGo19 (private to the owner).
v1 (cream + terracotta, hairline broadsheet, serif + mono) was judged too basic and too close to the
"tasteful default" that Anthropic's frontend-design skill warns about. v2 leans on the strongest reference.

## 1. Reference analysis (brands intentionally not named)

| Pattern seen | Why it works | Our version |
|---|---|---|
| Two colours only: near-white paper, black ink; photos are the only colour | Buildings carry the page | Paper `#FAFAF7` + Ink `#111110`, no accent |
| One geometric grotesque, regular weight, huge sizes, tight tracking | Type reads as structure | Figtree 400, display up to 208 px, −5.5 % |
| Sentence-case headlines that end with a full stop | Confident, human voice | Every statement is a sentence |
| Project page: big title + facts on the left, story and images on the right | Facts stay visible while you read | Pinned left column, scrolling right column |
| Filters as words with superscript counts | Shows the size of the body of work | Same device, our categories |
| Full-bleed and inset photos at their natural ratios | Feels like an exhibition, not a card grid | "Hung" images at different offsets |

Not taken: the reference's black text slabs, "+" link suffix, preloader, 3D image ring, logo, copy and photos.

## 2. Our signature: corbelled type
Large statements are set as lines that each step further right (0, 8vw, 16vw, 24vw), like the stones of a corbel.
It is the one decorative gesture, used for the page's main statement and the ink band on the home page.

## 3. Tokens
Colour — Paper `#FAFAF7` · Ink `#111110` · Mute `#67655E` (5.6:1, secondary text) · Stone `#E7E5DF` / `#D9D6CE` (image wells, list rules).
Type — Figtree 400 (500 only for the wordmark). Display 200/0.86/−5.5 % · Headline 96/0.92/−4.5 % · Title 48/1.0/−3 % · Lead 30/1.25 · Body 18/1.55 · Small 14/1.4. All fluid with `clamp()`, phone minimum ~40 px for display.
Space — 8 px base; page margin 20 px (phone) to 40 px (desktop); sections 96–180 px; no max-width on full-bleed images.
Shape — radius 0, no shadows, 1 px Ink rule above lists, Stone rules between rows. Ink section at most once per page.
Links — underlined words (2 px for large links), no arrows, no plus signs. One filled Ink button per form.
Motion — only two: corbelled headline steps in line by line on first load (700 ms, 90 ms stagger); project cover morphs into the project page (View Transitions, 600 ms). Reduced motion: none.

## 4. Banned defaults
- Card kits with rounded corners, shadows, gradient washes; centered hero + three-card row.
- Tracked all-caps eyebrows, middle-dot meta strings, arrows or "+" appended to links.
- Fade-and-slide-up on every section.
- Cream + terracotta, serif-for-elegance reflex, mono "technical" labels.
- Grey placeholder boxes in shipped pages: every slot gets a generated image.
