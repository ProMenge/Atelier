---
name: gen-images
description: Generate or regenerate site images locally with FLUX.2 klein 4B (ComfyUI) from art-direction/prompts.json, for Frederico to approve.
disable-model-invocation: true
argument-hint: "[--only id,id] [--count n] [--provider local|gemini]"
---

Default route is local and free (RTX 4060 Ti, ~10 s per image). The paid Gemini API script stays unused unless Frederico asks.

1. Read `art-direction/guide.md`. If a new image is needed, add an entry (id, aspect, use, provider, full-scene prompt) to `art-direction/prompts.json` first.
2. Make sure ComfyUI is running (`C:/Users/Frede/AI/ComfyUI_windows_portable/run_nvidia_gpu.bat`, or start `python_embeded/python.exe -s ComfyUI/main.py --windows-standalone-build --disable-auto-launch` in the background; it answers on http://127.0.0.1:8188).
3. Generate candidates: `node scripts/generate-local.mjs $ARGUMENTS` (default 3 per image, saved in `art-direction/.raw/local/<id>/<seed>.png`).
4. Look at every candidate yourself. Flag text, logos, distorted geometry, off-palette colour or a wrong drawing type (plan vs elevation).
5. Build the review page (`npm run images:review` → `art-direction/.raw/local/review.html`) and send Frederico your picks. Wait for his approval.
6. Copy each approved candidate to `art-direction/inbox/<id>.png`, run `npm run images:import -- --source local`.
7. Commit the WebPs and `manifest.json` in their own commit.
8. Manual alternative for a hard image: Gemini app / AI Studio with `art-direction/prompt-sheet.html` (`npm run images:sheet`); save into `art-direction/inbox/` and import with `--source gemini`.
9. Never read or print `.env.local`.
