# Corbel & Ash

**A website for an architecture studio that does not exist.**

[Live site](https://corbel-ash.vercel.app) · [Try the admin as a guest](https://corbel-ash.vercel.app/demo) · [Design system](docs/DESIGN.md) · [Motion system](docs/MOTION.md) · [Setup](docs/SETUP.md)

[![CI](https://github.com/ProMenge/Atelier/actions/workflows/ci.yml/badge.svg)](https://github.com/ProMenge/Atelier/actions/workflows/ci.yml)

> [!IMPORTANT]
> **This is a concept project.** Corbel & Ash is a fictional studio. Every project, person, address and
> figure is sample data. All photographs, drawings and portraits are AI-generated (FLUX.2 [klein] 4B,
> run locally); the people shown do not exist. The site says so on every page.

![Corbel & Ash home page: the statement "We build on what the ground already holds." set in three stepped lines](docs/readme/home.webp)

---

## The idea

Most small professional firms, such as architects, law practices and clinics, end up on a template:
a centred hero, three rounded cards and a contact form. Corbel & Ash is an answer to the question
*what would a bespoke site for one of them look like, built end to end?*

I picked an architecture studio because the trade is visual and opinionated. It cannot hide behind
stock photos, and every typographic choice reads as a stance. The brief I set myself:

- **Look like a studio, not a theme.** A small, reasoned design system with no default patterns.
- **Be a real product, not a mockup.** A database, an admin with two-factor sign-in, a protected
  contact form and tested access rules, all deployed on free tiers.
- **Move like a building, not like a slideshow.** Motion borrowed from how architects draw and
  how light moves across a facade.
- **Be honest.** A fictional studio, and nobody ever mistakes it for a real one.

## The studio, as written

Corbel & Ash is an invented practice in Lisbon, run by two partners: Inês Corbel (houses and
restoration) and Tomas Ash (public buildings). Their line is *"We build on what the ground already
holds"*: houses cut into slopes, granaries reused, roofs replanted with the plants lifted from the
site.

Both names are building words:

- A **corbel** is a stone that steps out from a wall to carry the one above.
- **Ash** is a timber, and what is left after fire, which suits a studio that builds from what is
  already there.

Ten projects across Portugal and Norway give the site enough depth to browse: houses,
a library in a ferry shed, market halls, cabins on a skerry. Each has a project sheet, a story,
a plan drawing and a gallery.

## Design

![Project page for Casa Talude: large title with its number 01/10 and a full-width photo of a house cut into a granite slope](docs/readme/project-hero.webp)

**The signature is corbelled type.** The home page statement is set in lines that each step further
right, like the stones of a corbel. It is used twice on the whole site, and every other title is
flush left.

Everything else is deliberately quiet:

| | |
|---|---|
| **Colour** | Two colours do the work: Paper `#FAFAF7` and Ink `#111110`. Stone `#E7E5DF` marks hover states and the concept bar, and one Mute grey `#67655E` (5.6:1) is used for secondary text. |
| **Type** | One family, Figtree, at regular weight only. It runs from 208 px display down to 12 px superscript counts, fluid with `clamp()`. |
| **Shape** | Radius 0, no shadows. 1 px rules above sections and hairlines between rows, like a drawing sheet. |
| **Grid** | 12 columns with asymmetric placements (7 · 5 · 6 · 12) on the home list. Every column collapses below 768 px. |
| **Links** | Underlined words. No arrows, no "+", and one filled button per form. |

The direction went through three rounds. The first, cream and terracotta with a serif, was too
generic. The second leaned too close to its main reference. The third came out of an audit of seven
studio and agency sites, which also fixed accessibility and mobile gaps. [`docs/DESIGN.md`](docs/DESIGN.md)
records what was taken from each reference, what was left, and a list of **banned defaults**:
tracked all-caps eyebrows, fade-up on every section, grey placeholder boxes and the rest.

![Project sheet with hairline rows (location, status, programme, area) beside the project story](docs/readme/project-sheet.webp)

## Motion

Twenty effects, each named after something on a building site and each tied to a place it earns.
They are mostly CSS: view transitions, scroll-driven animations and `@property`. JavaScript only
lerps the cursor label and the magnetic buttons.

![Screen recording: the preloader lifts, a project card morphs into the project page, the menu opens and the project index previews each row](docs/readme/motion.gif)

![Full-screen menu: five numbered links in large type with a preview photo of the hovered project](docs/readme/menu.webp)

| Effect | What it does |
|---|---|
| **Preloader** | On the first page of a visit, an ink sheet with the studio name and a count to 100 lifts away. It says "fictional studio" while it does. |
| **First Light** | A band of low sun crosses the home hero photo as the sheet lifts. |
| **Section Cut** | The new page is cut in from the top over the old one, like a section drawing. The header stays put. |
| **Shared Plate** | A project card's photo morphs into that project's hero. |
| **Elevation** | The menu opens as a full panel. Links rise storey by storey and a preview photo wipes in. |
| **Compact Lintel** | The header hides on scroll down and returns on scroll up. |
| **Survey Line** | Underlines draw like dimension lines, and list rows fill with stone. |
| **Cantilever** | Photos extend from their anchored edge as they enter. |
| **Spec Tally** | The project sheet's rules draw in and areas count up (`1,860 m²`). |
| **Grain Drift** | Hero photos drift inside their frames as you scroll. |
| **Plan Trace** | On the project index, a fixed slot shows the hovered project. |
| **North Point** | A small plan north-arrow cursor, with a project label on hover. |
| **Horizontal gallery** | The end of each project travels sideways at the page's own scroll speed. |
| **Reading progress** | A 2 px ink line on the header's edge. |

…plus title rises, magnetic buttons and Lenis smooth scroll. Everything turns off under
`prefers-reduced-motion` and the final state is shown. The full list, with timings, is in
[`docs/MOTION.md`](docs/MOTION.md).

![Project grid with a cursor label reading "Larch Pavilion · 2021" over the hovered photo](docs/readme/projects.webp)

## Images

There are 83 images, all AI-generated and all produced **for free on a home GPU** (RTX 4060 Ti 16 GB).
No stock photos and no paid API.

1. **Art direction first.** [`art-direction/guide.md`](art-direction/guide.md) sets one photographic
   language: daylight only (low sun or soft overcast), a limewash-granite-larch palette, corrected
   verticals, fine film grain, and no people in the buildings, so it reads as one photographer's
   body of work. Every image has its own prompt in
   [`art-direction/prompts.json`](art-direction/prompts.json).
2. **Generate locally.** `scripts/generate-local.mjs` drives FLUX.2 [klein] 4B through ComfyUI's API
   and makes several candidates per image.
3. **Review and pick.** `npm run images:review` builds a contact sheet of the candidates. Weak ones
   are regenerated with tighter prompts.
4. **Import.** `scripts/import-images.mjs` writes pre-sized WebP and blur placeholders and records alt
   text. Alt text describes the content, not the slot.

## Under the hood

```mermaid
flowchart LR
  V[Visitor] --> N[Next.js 16 on Vercel]
  N -->|public pages, ISR hourly| S[(Supabase Postgres)]
  V -->|enquiry + Turnstile token| A[Server action]
  A -->|verify| T[Cloudflare Turnstile]
  A -->|insert with secret key| S
  AD[Admin] -->|password + TOTP| AU[Supabase Auth]
  AU --> AP["/admin"]
  AP -->|writes need aal2, re-checked by RLS| S
  C[Vercel Cron, daily] -->|keep-alive| S
```

- **Next.js 16** (App Router, Server Components, React 19 view transitions) with **Tailwind CSS v4**.
  Every value comes from `@theme` tokens.
- **Supabase** holds projects, journal entries, media and messages. Public pages read through
  `lib/data.ts`, which falls back to the bundled sample content when no database is configured, so
  the repo runs with zero setup.
- **An admin at `/admin`** edits projects and journal entries, uploads images and reads enquiries.
  Anyone can [open it as a guest](https://corbel-ash.vercel.app/demo): every screen and check works,
  nothing is saved (see below).
- **Hosting** is Vercel Hobby. Pages are statically generated and revalidated hourly. A daily cron
  keeps the free Supabase project from pausing.

### Security

The admin is small, but it is locked down as if it were real:

- **No public sign-up.** Admins are created by hand and listed in `public.admins`.
- **Two-factor for every write.** Each admin enrols a TOTP authenticator. Server actions require an
  `aal2` session, and Row Level Security checks it again in the database (`private.is_admin()`).
- **No public insert on enquiries.** The server stores a message with the secret key only after
  Cloudflare Turnstile confirms a human.
- **Strict CSP.** Nonce-based on admin pages and static on public ones.
- **Narrow uploads.** Only WebP/AVIF under `uploads/`, in a bucket that cannot be listed.
- **Free tiers only.** Vercel Hobby, Supabase Free and Cloudflare Turnstile.

**Guest mode.** `/demo` opens the admin without an account, so reviewers can see the hidden half of
the project. A guest has no Supabase session:

- **Reads** use the anonymous client, so only published content and the media list are visible.
  Messages shows invented samples, never the real inbox.
- **Forms** run their full validation, then stop before the database and say so.
- **Uploads** are resized and encoded in the browser and shown as a preview, but never sent.
- **A real admin** signed in with two-factor always takes precedence over the guest cookie.

If a write ever slipped past the code, RLS would still refuse it, because there is no session to
authorise it.

![The admin in guest mode: a project form under a dark banner that says nothing is saved](docs/readme/admin-demo.webp)

### Quality

| Lighthouse 12 on the live site | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Home, mobile | 93–96 | 100 | 100 | 100 | 2.5–3.1 s | 0 |
| Home, desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 |
| Project page, mobile | 97–98 | 100 | 100 | 100 | 2.2–2.6 s | 0 |
| Project page, desktop | 100 | 100 | 100 | 100 | 0.5 s | 0.002 |

Mobile runs use Lighthouse's throttled 4G profile; the ranges are from two runs in December 2026.

The motion costs nothing at load: the preloader is CSS only, the hero image is preloaded, and
scroll effects run on scroll timelines rather than in JavaScript.

- **RLS tests** run against an in-memory Postgres (PGlite, no Docker) and cover who can read and
  write what.
- **Playwright end-to-end tests** run on the production build at desktop and phone sizes:
  navigation, the menu (focus trap, Escape, links) and the contact form.
- **GitHub Actions** runs the typecheck, the RLS tests, the build and the end-to-end tests on every
  pull request, with no secrets: without a database the site builds from its sample content.
- **Accessibility floor:** a visible 2 px focus ring, 44 px minimum targets, ≥ 4.5:1 text contrast,
  full keyboard use of the menu and a reduced-motion mode.
- **Responsive:** every screen is checked at 375, 768 and 1440 px.
- **Link previews:** each page, project and journal entry has its own Open Graph image, rendered at
  build time in the site's type and colours, plus a sitemap.

![Three phone screens: the home statement, the Ferry Hall Library project page and the contact page](docs/readme/mobile.webp)

## Running it

```bash
npm install
npm run dev            # http://localhost:3000, runs on sample content with no setup
npm run test:db        # Row Level Security tests
npm run build && npm run test:e2e
```

To connect a database and the admin, follow [`docs/SETUP.md`](docs/SETUP.md). The variables are
listed in `.env.example`.

<details>
<summary>Generating images yourself</summary>

1. Install ComfyUI portable and put the FLUX.2 [klein] 4B files from `Comfy-Org/Flux-2-Klein-4B` in
   its `models/` folder (`diffusion_models/flux-2-klein-4b.safetensors`,
   `text_encoders/qwen_3_4b.safetensors`, `vae/flux2-vae.safetensors`). Start ComfyUI.
2. `npm run images:local -- --only talude-hero` generates candidates in `art-direction/.raw/local/<id>/`.
3. `npm run images:review` builds a page to compare them.
4. Copy the chosen file to `art-direction/inbox/<id>.png` and run `npm run images:import -- --source local`,
   then `npm run db:seed`.

`scripts/generate-images.mjs` (Gemini API, paid) and `npm run images:sheet` remain as alternatives.
</details>

## Repository map

```
app/(site)/        public pages: home, projects, studio, approach, journal, contact
app/admin/         admin: projects, journal, media uploads, messages
components/        header and menu, photo, motion pieces (TitleRise, IndexList, HorizontalGallery…)
lib/               data access, sample content, image registry, env
supabase/          migrations (RLS in the same file as each table), seed, RLS tests
art-direction/     photographic guide and one prompt per image
scripts/           local image generation, import, seed builder
docs/              design system, motion system, setup
tests/e2e/         Playwright
```

## How it was made

Built by **Frederico Menge** as a portfolio piece, working with
[Claude Code](https://claude.com/claude-code) as a pair. The process followed the order a client
project would:

1. Naming and positioning.
2. Reference research and three rounds of visual direction on a shared canvas.
3. Art direction and image generation.
4. The public site, then the database, admin and security.
5. A motion pass, reviewed for smoothness and accessibility.

Commits are small and describe one change each.

---

<sub>Corbel & Ash is fictional. Projects, people, quotes, addresses and figures are invented for
demonstration. Images are AI-generated. Any resemblance to real buildings or practices is
unintended.</sub>
