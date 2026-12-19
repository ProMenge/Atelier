#!/usr/bin/env node
// Imports approved images from art-direction/inbox/<id>.(png|jpg|jpeg|webp) into the site:
// crops to the aspect ratio in prompts.json, resizes, writes public/images/generated/<id>.webp,
// records size + blur placeholder in manifest.json and archives the original in art-direction/.raw/.
//
//   node scripts/import-images.mjs [--source gemini|flux2-klein-4b] [--max 2400]

import { readFile, writeFile, readdir, mkdir, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inbox = path.join(root, 'art-direction', 'inbox');
const rawDir = path.join(root, 'art-direction', '.raw');
const outDir = path.join(root, 'public', 'images', 'generated');
const manifestPath = path.join(outDir, 'manifest.json');

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const sourceArg = opt('source', null);
const maxEdge = Number(opt('max', 2400));

const { images } = JSON.parse(await readFile(path.join(root, 'art-direction', 'prompts.json'), 'utf8'));
const byId = new Map(images.map((i) => [i.id, i]));

let manifest = { images: {} };
try {
  manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
} catch {}

await mkdir(outDir, { recursive: true });
await mkdir(rawDir, { recursive: true });

const files = (await readdir(inbox)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
if (!files.length) console.log('Inbox is empty.');

for (const file of files) {
  const id = path.parse(file).name.toLowerCase();
  const spec = byId.get(id);
  if (!spec) {
    console.warn(`skip ${file}: no image with id "${id}" in prompts.json`);
    continue;
  }
  const [aw, ah] = spec.aspect.split(':').map(Number);
  const width = aw >= ah ? maxEdge : Math.round((maxEdge * aw) / ah);
  const height = Math.round((width * ah) / aw);
  const input = path.join(inbox, file);

  const img = sharp(input).rotate().resize({ width, height, fit: 'cover', position: 'attention', withoutEnlargement: false });
  const info = await img.clone().webp({ quality: 82 }).toFile(path.join(outDir, `${id}.webp`));
  const blur = await sharp(input).resize(16, Math.round((16 * ah) / aw), { fit: 'cover' }).webp({ quality: 40 }).toBuffer();

  const source = sourceArg || (spec.provider === 'gemini' ? 'gemini' : 'flux2-klein-4b');
  manifest.images[id] = {
    src: `/images/generated/${id}.webp`,
    width: info.width,
    height: info.height,
    aspect: spec.aspect,
    blurDataURL: `data:image/webp;base64,${blur.toString('base64')}`,
    source,
    importedAt: new Date().toISOString(),
  };
  await mkdir(path.join(rawDir, source), { recursive: true });
  await rename(input, path.join(rawDir, source, `${id}-${Date.now()}${path.extname(file)}`));
  console.log(`imported ${id} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB, ${source})`);
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
