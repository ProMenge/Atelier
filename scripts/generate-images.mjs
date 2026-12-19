#!/usr/bin/env node
// Generates the site's imagery with the Gemini API (Interactions endpoint) from art-direction/prompts.json.
//
//   node --env-file=.env.local scripts/generate-images.mjs [--dry-run] [--only id[,id]] [--force] [--ref id[,id]]
//
// Env: GEMINI_API_KEY (required), GEMINI_IMAGE_MODEL (default gemini-nano-banana-3),
//      GEMINI_IMAGE_SIZE (1K | 2K | 4K, default 2K).
// Output: public/images/generated/<id>.jpg and public/images/generated/manifest.json.
// Idempotent: existing images are skipped unless --force.

import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'images', 'generated');
const manifestPath = path.join(outDir, 'manifest.json');

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1].split(',').map((s) => s.trim()).filter(Boolean) : [];
};

const dryRun = flag('dry-run');
const force = flag('force');
const only = option('only');
const refs = option('ref');

const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-nano-banana-3';
const imageSize = (process.env.GEMINI_IMAGE_SIZE || '2K').toUpperCase();
const apiKey = process.env.GEMINI_API_KEY;
const endpoint = 'https://generativelanguage.googleapis.com/v1beta/interactions';

const exists = (p) => access(p).then(() => true, () => false);

async function loadManifest() {
  try {
    return JSON.parse(await readFile(manifestPath, 'utf8'));
  } catch {
    return { model: null, images: {} };
  }
}

function findImage(node) {
  // Expected shape: { steps: [{ type: 'model_output', content: [{ type: 'image', data, mime_type }] }] }
  for (const step of node?.steps ?? []) {
    for (const part of step?.content ?? []) {
      if (part?.type === 'image' && part.data) return part;
    }
  }
  if (node?.output_image?.data) return node.output_image;
  return null;
}

async function generate(item, style, references) {
  const input = [
    ...references,
    { type: 'text', text: `${style}\n\nScene: ${item.prompt}` },
  ];
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'x-goog-api-key': apiKey,
      'Content-Type': 'application/json',
      'Api-Revision': '2026-05-20',
    },
    body: JSON.stringify({
      model,
      input,
      response_format: { type: 'image', mime_type: 'image/jpeg', aspect_ratio: item.aspect, image_size: imageSize },
    }),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 600)}`);
  const image = findImage(JSON.parse(text));
  if (!image) throw new Error(`No image in response: ${text.slice(0, 600)}`);
  return Buffer.from(image.data, 'base64');
}

async function main() {
  const { style, images } = JSON.parse(await readFile(path.join(root, 'art-direction', 'prompts.json'), 'utf8'));
  const unknown = only.filter((id) => !images.some((i) => i.id === id));
  if (unknown.length) throw new Error(`Unknown id(s): ${unknown.join(', ')}`);

  await mkdir(outDir, { recursive: true });
  const manifest = await loadManifest();

  const todo = [];
  for (const item of images) {
    if (only.length && !only.includes(item.id)) continue;
    const file = path.join(outDir, `${item.id}.jpg`);
    if (!force && (await exists(file))) continue;
    todo.push(item);
  }

  console.log(`Model ${model} · size ${imageSize} · ${todo.length} image(s) to generate${dryRun ? ' (dry run)' : ''}`);
  for (const item of todo) console.log(`  - ${item.id} (${item.aspect})`);
  if (dryRun || todo.length === 0) return;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not set. Put it in .env.local and run with --env-file=.env.local');

  const references = [];
  for (const id of refs) {
    const file = path.join(outDir, `${id}.jpg`);
    if (!(await exists(file))) throw new Error(`Reference image ${id}.jpg not found`);
    references.push({ type: 'image', mime_type: 'image/jpeg', data: (await readFile(file)).toString('base64') });
  }

  let failed = 0;
  for (const item of todo) {
    process.stdout.write(`Generating ${item.id}... `);
    try {
      const buffer = await generate(item, style, references);
      await writeFile(path.join(outDir, `${item.id}.jpg`), buffer);
      manifest.images[item.id] = {
        file: `/images/generated/${item.id}.jpg`,
        aspect: item.aspect,
        use: item.use,
        model,
        size: imageSize,
        references: refs,
        generatedAt: new Date().toISOString(),
      };
      manifest.model = model;
      await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
      console.log(`ok (${Math.round(buffer.length / 1024)} KB)`);
    } catch (err) {
      failed += 1;
      console.log('failed');
      console.error(`  ${err.message}`);
    }
  }
  if (failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
