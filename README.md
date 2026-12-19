# Corbel & Ash — architecture studio (portfolio concept)

> **This is a concept project.** Corbel & Ash is a fictional architecture studio.
> Every project, person, address and figure on the site is sample data.
> All photographs, drawings and portraits are AI-generated (FLUX.2 [klein] 4B, run locally); the people shown do not exist.

A design-led website for an architecture studio, built to show what a bespoke (non-template)
site for a professional-services firm can look like.

## Stack

- Next.js 16 (App Router, Server Components, TypeScript) + Tailwind CSS v4
- Supabase: Postgres, Auth with TOTP 2FA, Row Level Security, Storage
- Cloudflare Turnstile on the contact form (and on sign-in, through Supabase Auth)
- Vercel (Hobby) for hosting
- Image pipeline: `art-direction/` prompts → local FLUX.2 [klein] 4B via ComfyUI (`scripts/generate-local.mjs`) → `scripts/import-images.mjs` (WebP + blur placeholders)

## Status

- [x] Visual direction v3 approved (see `docs/DESIGN.md`, `docs/MOTION.md`)
- [x] Art direction and 22 images
- [x] Public site (home, projects, studio, journal, contact)
- [x] Database schema, RLS (tested), seed; admin with password + TOTP, uploads, messages
- [ ] Connect Supabase, Vercel and Turnstile (`docs/SETUP.md`) and deploy

## Running it

```
npm install
npm run dev          # http://localhost:3000, sample content until Supabase is configured
npm run test:db      # Row Level Security tests (PGlite, no Docker)
npm run build && npm run test:e2e   # Playwright on the production build
```

Without environment variables the public site runs on the sample content in `lib/content.ts`.
To connect the database and the admin, follow `docs/SETUP.md` (variables listed in `.env.example`).

### How the admin is protected

- No public sign-up: admins are created by hand and listed in `public.admins`.
- Every admin enrols a TOTP authenticator; all writes require an `aal2` session, checked by the
  server actions and again by Row Level Security (`private.is_admin()`).
- Contact enquiries have no public insert policy: the server stores them with the secret key only
  after a Turnstile check.
- Nonce-based CSP on admin pages, static CSP on public pages, uploads limited to WebP/AVIF under
  `uploads/` in a public bucket that cannot be listed.

## Generating images

Free and local, on an NVIDIA GPU (tested on an RTX 4060 Ti 16 GB):

1. Install ComfyUI portable and put the FLUX.2 [klein] 4B files from `Comfy-Org/Flux-2-Klein-4B` in its `models/`
   folder (`diffusion_models/flux-2-klein-4b.safetensors`, `text_encoders/qwen_3_4b.safetensors`, `vae/flux2-vae.safetensors`). Start ComfyUI.
2. `npm run images:local -- --only talude-hero` generates three candidates in `art-direction/.raw/local/<id>/`.
3. `npm run images:review` builds a local page to compare them.
4. Copy the chosen file to `art-direction/inbox/<id>.png` and run `npm run images:import -- --source local`.

`scripts/generate-images.mjs` (Gemini API, paid) and `npm run images:sheet` (prompts to paste into the Gemini app) remain as alternatives.

Prompts live in `art-direction/prompts.json`; the shared style rules in `art-direction/guide.md`.
