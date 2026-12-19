#!/usr/bin/env node
// Builds art-direction/prompt-sheet.html: a local page with copy buttons for generating images by hand
// in the Gemini app / Google AI Studio (Nano Banana). Open the file in a browser.
//
//   node scripts/build-prompt-sheet.mjs

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { style, images } = JSON.parse(await readFile(path.join(root, 'art-direction', 'prompts.json'), 'utf8'));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const full = (img) => `${style}\n\nScene: ${img.prompt}\n\nAspect ratio ${img.aspect}, landscape-quality photograph, no text.`;

const groups = [
  ['gemini', 'Gemini first: the images that carry the site'],
  ['local', 'Local FLUX first: Gemini optional'],
];

const card = (img) => `
<article>
  <header><h3>${esc(img.id)}</h3><span>${esc(img.aspect)} · ${esc(img.use)}</span></header>
  ${img.reference ? `<p class="ref">Attach <b>${esc(img.reference)}</b> as a reference image and add: “Same building as the reference image.”</p>` : ''}
  <pre>${esc(full(img))}</pre>
  <div class="actions">
    <button data-copy="${esc(full(img))}">Copy prompt</button>
    <button data-copy="${esc(img.id)}">Copy file name</button>
  </div>
</article>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Corbel &amp; Ash — image prompt sheet</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{margin:0;background:#FAFAF7;color:#111110;font:16px/1.5 system-ui,sans-serif}
main{max-width:980px;margin:0 auto;padding:40px 20px 120px}
h1{font-weight:400;font-size:56px;line-height:.9;letter-spacing:-.04em;margin:0 0 24px}
h2{font-weight:400;font-size:32px;letter-spacing:-.02em;margin:72px 0 16px;border-top:1px solid #111110;padding-top:16px}
ol.steps{padding-left:20px;max-width:720px}
article{border-bottom:1px solid #D9D6CE;padding:24px 0}
article header{display:flex;justify-content:space-between;gap:16px;align-items:baseline;flex-wrap:wrap}
h3{margin:0;font-size:22px;font-weight:500}
article header span{color:#67655E;font-size:14px}
pre{white-space:pre-wrap;background:#fff;border:1px solid #D9D6CE;padding:14px;font:13px/1.5 ui-monospace,monospace}
.ref{background:#111110;color:#FAFAF7;padding:8px 12px;font-size:14px}
.actions{display:flex;gap:8px;flex-wrap:wrap}
button{font:inherit;min-height:40px;padding:0 16px;border:1px solid #111110;background:#FAFAF7;cursor:pointer}
button.done{background:#111110;color:#FAFAF7}
</style></head><body><main>
<h1>Image prompt sheet</h1>
<ol class="steps">
<li>Open <b>Google AI Studio</b> (choose the Nano Banana image model and set the aspect ratio shown on each card) or the <b>Gemini app</b>.</li>
<li>Paste the prompt. Generate 2–4 options and download the best one.</li>
<li>Rename the file to the card's name (e.g. <code>talude-hero.png</code>) and drop it in <code>atelier/art-direction/inbox/</code>.</li>
<li>For cards marked “Attach…”, upload that already-approved image in the same chat so the building stays consistent.</li>
<li>When you are done, tell Claude: it runs <code>node scripts/import-images.mjs</code> to resize, convert and register them.</li>
</ol>
<p>All images are AI-generated for a fictional studio. Google images carry an invisible SynthID watermark; the site discloses this.</p>
${groups.map(([key, title]) => `<h2>${title}</h2>${images.filter((i) => (i.provider || 'local') === key).map(card).join('')}`).join('')}
</main>
<script>
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button[data-copy]'); if (!b) return;
  await navigator.clipboard.writeText(b.dataset.copy);
  const t = b.textContent; b.textContent = 'Copied'; b.classList.add('done');
  setTimeout(() => { b.textContent = t; }, 1400);
});
</script>
</body></html>`;

await writeFile(path.join(root, 'art-direction', 'prompt-sheet.html'), html);
console.log('Wrote art-direction/prompt-sheet.html');
