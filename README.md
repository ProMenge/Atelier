# Corbel & Ash — architecture studio (portfolio concept)

> **This is a concept project.** Corbel & Ash is a fictional architecture studio.
> Every project, person, address and figure on the site is sample data.
> All photographs and portraits are AI-generated (Google Gemini) and carry a SynthID watermark.

A design-led website for an architecture studio, built to show what a bespoke (non-template)
site for a professional-services firm can look like.

## Planned stack

- Next.js 16 (App Router, Server Components, TypeScript) + Tailwind CSS v4
- Supabase: Postgres, Auth with TOTP 2FA, Row Level Security, Storage
- Cloudflare Turnstile on the contact form
- Vercel (Hobby) for hosting
- Image pipeline: `scripts/generate-images.mjs` + `art-direction/` (Gemini API)

## Status

- [x] Visual direction (design canvas, pending approval)
- [x] Art-direction guide and image generation script
- [ ] App scaffold, database, admin, deploy

## Generating images

1. Create `.env.local` in the repo root (it is git-ignored) with `GEMINI_API_KEY=...`.
2. `node --env-file=.env.local scripts/generate-images.mjs --dry-run` to see what would be generated.
3. `node --env-file=.env.local scripts/generate-images.mjs` to generate the missing images
   (`--only <id>` for one image, `--force` to regenerate).

Prompts live in `art-direction/prompts.json`; the shared style rules in `art-direction/guide.md`.
