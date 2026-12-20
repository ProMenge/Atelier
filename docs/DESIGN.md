# Corbel & Ash — design system (v3, approved)

Visual direction canvas: https://claude.ai/artifact/1f17K1Gw9WiNrLP6YeGo19 (private to the owner).
Page "v3 — refined after audit" is the approved direction; page "v2" is kept for comparison.
History: v1 (cream + terracotta, serif + mono) was too basic. v2 leaned on CLOU. v3 came from an audit of all
seven references, which found v2 too close to CLOU and fixed accessibility and mobile gaps.

## 1. References: what we take, what we leave
Brands are named here for the team only; nothing of theirs (logos, copy, photos, code) is copied.

| Reference | What defines it | We take | We leave |
|---|---|---|---|
| CLOU (primary; Refero febf1c02 + live site) | Cream and black only, one geometric grotesque at 109–201 px / 0.8, full-stop statements, outline buttons, superscript counts | Two-colour discipline, huge regular-weight type, sentence-case full stops, filter words with counts | Header layout, project-page composition, giant footer wordmark, preloader, 3D ring, black slabs, "+" links, outline-only buttons (we allow one filled button per form) |
| IDHEAL (8d8d5861) | Helvetica Neue display 105/0.8 with a serif body, outlined colour accents, asymmetric magazine layout, rounded pill nav | Asymmetric 12-column placement | Serif pairing, colour accents, rounded corners, nav shadow |
| Charlie Phipps (7f6799d9) | Helvetica 400 only at 162/0.9, near-black canvas, text over full-bleed photos, three-point floating nav | Minimal header chrome, one weight | Dark canvas, text on photos, ↗ arrows |
| Yllw (9483a10e) | Putty canvas, one variable grotesque up to 216 px, 1 px hairline tables | Warm stone tint (`Stone`), hairline spec tables | Uppercase display, signal-yellow bar |
| Dash Digital (6036b661) | Founders Grotesk 300 at 70–101 px / 0.8, warm grey, 2-up case frames | Large paired images | Light 300 display (noted as an option), dark pill CTAs, uppercase meta |
| Dul Zorigoo (c8ca6c83) | Everything ≤ 15 px, no headlines, fixed bio rail, masonry, `#ebebeb` hairlines | Hairline system, text-first team list | Its small-type-only scale |
| Apron (dfbcffc2) | Fintech: buttercream canvas, 800 slab, yellow pills, rounded cards | Nothing | Everything (conflicts with §4) |

## 2. Signature: corbelled type, used twice
Large statements set as lines that each step further right (0, 8vw, 16vw), like the stones of a corbel.
Only on the home page's main statement and the home ink band. Every other title is flush left.

## 3. Tokens
Colour — Paper `#FAFAF7` · Ink `#111110` · Mute `#67655E` (5.6:1 on Paper; secondary text, never on images) · Stone `#E7E5DF` (concept bar, row hover) / `#D9D6CE` (rules between rows, image wells while loading).
Mute is a deliberate departure from CLOU's no-grey rule.
Type — Figtree 400 (500 only for the wordmark). Display 208/0.84/−6 % · Statement 176/0.88/−5.5 % · Headline 96/0.92/−4.5 % · Title 48/1.0/−3 % · Lead 30/1.25 · Body 18/1.55 · Small 14/1.4 · Minimum 12 (superscript counts). All fluid with `clamp()`; phone display minimum 40 px.
Grid — 12 columns, gutter `clamp(16px, 2.2vw, 32px)`, page margin 20 → 40 px; every column collapses to full width below 768 px. Home project list spans: 7 · 5 (from col 8) · 6 (from col 2) · 12.
Space — 8 px base; sections 96–180 px.
Shape — radius 0, no shadows. 1 px Ink rule above lists and sections, Stone rules between rows. Ink section at most once per site page (the home ink band); everything else is Paper.
Links — underlined words (2 px for large links), no arrows, no "+". One filled Ink button per form.
Images — captions sit under images, never on them. Alt text describes the content ("Casa Talude: a low limewash house cut into a granite slope"), not the slot.

## 4. Components (v3)
- Concept bar: Stone background, 13 px Ink text, on every page.
- Header: wordmark left; from 1024 px five text links (Projects, Studio, Approach, Journal, Contact) and a "Menu" toggle right; Stone hairline below. It hides on scroll down and returns on scroll up. "Menu" opens a full-screen Paper panel (Elevation) with five numbered links, a preview photo on desktop and a bottom band (write, visit, now on site, fiction note).
- Footer on every page: "Start a conversation" link, studio address, contact; then the studio coordinates (38°42′ N, 9°09′ W) set large, with the fiction note. No giant wordmark.
- Project page: full-width title + project number (01/12 in Mute), full-width hero image, then a pinned project sheet (hairline rows, 14/18 px) in columns 1–4 and the story in 6–12. Ends with a Paper "Next project" band containing "All projects".
- Work list: rows on the 12-column grid; hover turns the row Stone (not Ink).
- Studio: two partners large (5 columns each), associates as a text list (name, role, project).
- Contact: underlined-bottom fields ≥ 48 px tall, native radio buttons (20 px, Ink accent), one filled "Send enquiry" button (56 px).

## 5. Accessibility floor
`:focus-visible` 2 px Ink outline, offset 4 px (Paper outline on Ink). Every link, filter and button ≥ 44 px tall. Text contrast ≥ 4.5:1. Reduced motion: all motion off, final states shown.

## 6. Motion
See `docs/MOTION.md` (14 effects plus 6 extras, as built; canvas boards "v4" and "06 — Extras"). The preloader and cursor we first ruled out came back on the owner's request in our own form: an ink sheet that says the studio is fictional, and a small north-arrow cursor.

## 7. Banned defaults
- Card kits with rounded corners, shadows, gradient washes; centered hero + three-card row; staggered card rows.
- Tracked all-caps eyebrows, middle-dot meta strings, arrows or "+" appended to links.
- Fade-and-slide-up on every section.
- Cream + terracotta, serif-for-elegance reflex, mono "technical" labels.
- Boxed chip buttons as form options; more than one filled element per form.
- Grey placeholder boxes in shipped pages: every slot gets a generated image.
