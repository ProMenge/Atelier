---
name: gen-images
description: Generate or regenerate site images with the Gemini API from art-direction/prompts.json.
disable-model-invocation: true
argument-hint: "[--only id,id] [--force] [--ref id]"
---

1. Read `art-direction/guide.md`. If a new image is needed, add an entry (id, aspect, use, full-scene prompt) to `art-direction/prompts.json` first.
2. Run a dry run and show Frederico the list and estimated cost (Gemini image models have no free tier; about US$0.05 per 2K image on gemini-nano-banana-3, as of Dec 2026):
   `node --env-file=.env.local scripts/generate-images.mjs --dry-run $ARGUMENTS`
3. Only after he confirms, run it without `--dry-run`. For a consistent series, pass one or two approved images with `--ref`.
4. Look at every generated image. Regenerate (`--only id --force`) anything with text, logos, distorted geometry or off-palette colour.
5. Never read or print `.env.local`.
6. Commit the images and manifest in their own commit.
