#!/usr/bin/env node
// Builds art-direction/.raw/local/review.html: every local candidate grouped by image id,
// labelled A, B, C… so picks can be given as "talude-hero B". Local only (the .raw folder is git-ignored).
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'art-direction', '.raw', 'local');
const { images } = JSON.parse(await readFile(path.join(root, 'art-direction', 'prompts.json'), 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

let sections = '';
for (const img of images) {
  let files = [];
  try {
    files = (await readdir(path.join(dir, img.id))).filter((f) => f.endsWith('.png'));
  } catch {}
  const withTime = await Promise.all(files.map(async (f) => ({ f, t: (await stat(path.join(dir, img.id, f))).mtimeMs })));
  withTime.sort((a, b) => a.t - b.t);
  const cards = withTime
    .map(({ f }, i) => {
      const letter = String.fromCharCode(65 + i);
      return `<figure><a href="${img.id}/${f}" target="_blank"><img src="${img.id}/${f}" alt="${esc(img.id)} option ${letter}" loading="lazy"></a><figcaption><b>${letter}</b> · seed ${f.replace('.png', '')}</figcaption></figure>`;
    })
    .join('');
  sections += `<section><h2>${img.id} <small>${img.aspect} · ${esc(img.use)} · ${img.provider === 'gemini' ? 'planned for Gemini' : 'local'}</small></h2><p>${esc(img.prompt)}</p><div class="row">${cards || '<em>No candidates yet.</em>'}</div></section>`;
}

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Corbel &amp; Ash — image review</title>
<style>body{margin:0;padding:32px;font:16px/1.5 system-ui,sans-serif;background:#FAFAF7;color:#111110}h1{font-weight:400;font-size:48px;margin:0 0 8px}
section{border-top:1px solid #111110;padding:24px 0 40px}h2{font-weight:500;margin:0}small{font-weight:400;color:#67655E;font-size:14px}p{color:#67655E;max-width:90ch;font-size:14px}
.row{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:16px}img{width:100%;display:block}figure{margin:0}figcaption{font-size:14px;padding-top:6px}</style></head>
<body><h1>Image review</h1><p>Local FLUX.2 [klein] 4B candidates. Reply with picks like “talude-hero B”, or “redo” plus what to change. Click an image for full size.</p>${sections}</body></html>`;
await writeFile(path.join(dir, 'review.html'), html);
console.log(path.join(dir, 'review.html'));
