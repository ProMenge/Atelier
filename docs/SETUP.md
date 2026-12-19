# Setup: Supabase, Vercel and Turnstile

Everything runs on free plans: **Supabase Free**, **Vercel Hobby**, **Cloudflare Turnstile**.
Until Supabase is connected the site runs on the sample content in `lib/content.ts`, so each
step below can be done on its own.

Never paste keys into chat or commit them. They go into the Supabase, Vercel and Cloudflare
dashboards, or into `.env.local` on your machine.

## Environment variables

| Variable | Where it comes from | Used by |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase ↔ Vercel integration (created automatically) | everything |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase ↔ Vercel integration (created automatically) | public reads, sign-in, admin |
| `SUPABASE_SECRET_KEY` | Supabase ↔ Vercel integration (created automatically) | contact form insert, cron (server only) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare → Turnstile → your widget | contact form, sign-in |
| `TURNSTILE_SECRET_KEY` | Cloudflare → Turnstile → your widget | contact form check (server) |
| `CRON_SECRET` | you generate it (see step 4) | `/api/cron/keepalive` |
| `NEXT_PUBLIC_SITE_URL` | your Vercel address, e.g. `https://corbel-ash.vercel.app` | metadata, auth links |

## 1. Supabase project

Supabase Free allows two active projects; Portico already uses one.

**Done (2026-12-19):** project `corbel-ash` (ref `wdlfiwbjldcrpmmphnca`, us-east-1, org
"Portfólio"), created through the Supabase connector. The four migrations and the seed are
applied; security advisors report nothing. Migration file names match the versions recorded in
the project, so `npx supabase db push --remote` only sends new ones. To rebuild from scratch on
another project:

```
npx supabase login
npx supabase link --project-ref <ref>
npx supabase db push --remote --include-seed
```

Still to do in the dashboard:

3. **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up".
   Email provider stays on. Under **Passwords**: minimum length **12**, require lowercase,
   uppercase, digits and symbols. Turn on **Secure password change**.
4. **Authentication → URL Configuration**: Site URL = your Vercel address; Redirect URLs =
   `http://localhost:3000/**` and `https://<your-vercel-address>/**`.
5. **Authentication → Multi-Factor**: make sure **TOTP** is enabled (free on every plan).

## 2. Your admin account

1. **Authentication → Users → Add user → Create new user**: your email, a strong password,
   tick **Auto Confirm User**.
2. **SQL Editor**, run (with your email):
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
   Only people listed in `public.admins` can reach `/admin`, and only after the authenticator step.

## 3. Cloudflare Turnstile

1. dash.cloudflare.com → **Turnstile → Add widget**. Name `Corbel & Ash`, hostnames
   `localhost` and your Vercel host (e.g. `corbel-ash.vercel.app`), mode **Managed**.
2. Keep the page open: you will copy the **site key** and **secret key** into Vercel in step 4.
3. Optional but recommended, to protect sign-in too: Supabase → **Authentication → Attack
   Protection → Enable CAPTCHA protection**, provider **Turnstile**, paste the same **secret key**
   there. The sign-in form already sends the token.

## 4. Vercel

1. vercel.com → **Add New → Project** → import `ProMenge/Atelier`. Framework: Next.js (detected).
   Production branch: the repo's default branch.
2. **Integrations → Supabase** (Marketplace) → connect it to this Vercel project and pick the
   `corbel-ash` Supabase project. This creates the three Supabase variables.
3. **Settings → Environment Variables**, add for Production and Preview:
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (from step 3)
   - `CRON_SECRET`: generate one on your machine with `node -e "console.log(crypto.randomBytes(32).toString('hex'))"` and paste it straight into Vercel
   - `NEXT_PUBLIC_SITE_URL`: `https://<your-vercel-address>`
4. **Deployments → Redeploy** so the new variables are picked up. The daily keepalive cron in
   `vercel.json` starts automatically (Hobby allows one run a day, which is enough to stop Supabase
   Free from pausing after a week of inactivity).

## 5. First sign-in

1. Open `https://<your-vercel-address>/login`, sign in with the account from step 2.
2. `/mfa` shows a QR code: scan it with an authenticator app (1Password, Google Authenticator,
   Authy), type the 6-digit code. From then on every sign-in asks for a code.
3. `/admin` lets you edit projects and journal entries, upload images and read enquiries.

## Local development with the database

Copy `.env.example` to `.env.local` and fill it from the Supabase dashboard (**Project Settings →
API Keys**) and the Turnstile test keys listed in the file. Then `npm run dev`.

## Checks

- `npm run test:db`: RLS tests on the migrations (PGlite, no Docker needed).
- `npm run build && npm run test:e2e`: Playwright tests on the production build.
- After any migration: Supabase **Advisors** (or ask Claude to run them through the connector).
