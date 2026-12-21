# Corbel & Ash — working notes for Claude

Portfolio concept: a fictional architecture studio site. Owner: Frederico (talk to him in Portuguese; all site copy in English).

## Non-negotiables
- The site and README must say the studio is fictional, data is sample data, and images/portraits are AI-generated.
- Free tiers only: Vercel Hobby, Supabase Free, Cloudflare Turnstile. Images are generated locally for free (FLUX.2 klein 4B in ComfyUI); the Gemini API is paid and needs Frederico's OK.
- Commits are authored as Frederico Menge (repo-local git config); keep the Co-Authored-By trailer.
- Never ask for secrets in chat. Keys go in `.env.local` (git-ignored, and Claude is denied read access) or through the Supabase/Vercel connectors.
- Nothing from Brasil Paralelo.
- Small commits with clear messages on the session's work branch; never commit to `main` directly.
- `main` is the default branch and Vercel's production branch. Work on `claude/foundation` (pushes are previews) and reach production with a pull request after CI (`.github/workflows/ci.yml`) passes. The GitHub connector cannot open PRs here (403): give Frederico the title and body.

## Design
- Before any UI work read `docs/DESIGN.md` (tokens, reference analysis, banned defaults) and use the `frontend-design` skill.
- Use tokens from `app/globals.css` `@theme`; no raw hex, px font sizes or ad-hoc spacing in components.
- A screen is done only with screenshots at 375, 768 and 1440 px, checked by the `design-reviewer` agent.
- Images: only real generated images via `next/image` (no grey boxes in shipped pages). New images: add a prompt to `art-direction/prompts.json` and run `/gen-images`.

## Commands (Windows: use npm.cmd / npx.cmd in PowerShell, or Git Bash)
- Images (local, ComfyUI running): `npm run images:local -- --only id` → `npm run images:review` → copy pick to `art-direction/inbox/` → `npm run images:import -- --source local`
- App: `npm run dev` · `npm run build` · `npm run typecheck` · `npm run test:db` (RLS, PGlite) · `npm run test:e2e` (after build).
- Public pages read through `lib/data.ts` (Supabase when env is set, else `lib/content.ts`); images via `components/Photo.tsx` (always pass `sizes`). After changing `lib/content.ts`, run `npm run db:seed`.
- Admin: `app/admin` (server actions call `requireAdmin()`; RLS re-checks). Setup steps: `docs/SETUP.md`.

## Supabase / Vercel gotchas (learned on Portico)
- Supabase CLI 3: remote commands need `--remote` / `--remote=<ref>`; e.g. `supabase db push --remote --include-seed`. Without it they hit the local DB.
- The Supabase↔Vercel integration creates NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY and SUPABASE_SECRET_KEY.
- After every migration: RLS enabled + policies in the same migration, a test, then `get_advisors` through the Supabase connector. The `rls-reviewer` agent reviews changes under `supabase/`.
- Supabase Storage image transforms are Pro-only and Vercel Hobby has 5K image optimisations/month: ship pre-sized WebP/AVIF from `public/`, set `sizes` on every `next/image`.
