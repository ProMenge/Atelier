#!/usr/bin/env node
// Generates image candidates locally with FLUX.2 [klein] 4B through a running ComfyUI (free, on your GPU).
// Prompts come from art-direction/prompts.json (style + scene), same as the Gemini sheet.
//
// Usage (ComfyUI must be running: run_nvidia_gpu.bat):
//   node scripts/generate-local.mjs --only talude-plan            # 3 candidates
//   node scripts/generate-local.mjs --provider local --count 2    # every "local" image
//   node scripts/generate-local.mjs --only talude-hero --seed 42 --steps 4
// Candidates land in art-direction/.raw/local/<id>/<seed>.png. Copy the one you like to
// art-direction/inbox/<id>.png (or pass --pick to send the first candidate straight there),
// then run `npm run images:import`.

import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const HOST = opt('host', process.env.COMFY_HOST || 'http://127.0.0.1:8188');
const COUNT = Number(opt('count', 3));
const STEPS = Number(opt('steps', 4)); // klein 4B is step-distilled: 4 steps, CFG 1
const SEED = opt('seed');
const ONLY = opt('only');
const PROVIDER = opt('provider');
const UNET = opt('unet', 'flux-2-klein-4b.safetensors');

// ~1.6–1.8 MP, multiples of 16 (the import step crops/resizes to the final size).
const SIZES = {
  '21:9': [2048, 880],
  '16:9': [1920, 1088],
  '3:2': [1728, 1152],
  '4:5': [1152, 1440],
  '3:4': [1152, 1536],
  '1:1': [1280, 1280],
};

function workflow(text, [width, height], seed) {
  return {
    1: { class_type: 'UNETLoader', inputs: { unet_name: UNET, weight_dtype: 'default' } },
    2: { class_type: 'CLIPLoader', inputs: { clip_name: 'qwen_3_4b.safetensors', type: 'flux2', device: 'default' } },
    3: { class_type: 'VAELoader', inputs: { vae_name: 'flux2-vae.safetensors' } },
    4: { class_type: 'CLIPTextEncode', inputs: { clip: ['2', 0], text } },
    5: { class_type: 'CLIPTextEncode', inputs: { clip: ['2', 0], text: '' } },
    6: { class_type: 'CFGGuider', inputs: { model: ['1', 0], positive: ['4', 0], negative: ['5', 0], cfg: 1 } },
    7: { class_type: 'KSamplerSelect', inputs: { sampler_name: 'euler' } },
    8: { class_type: 'Flux2Scheduler', inputs: { steps: STEPS, width, height } },
    9: { class_type: 'EmptyFlux2LatentImage', inputs: { width, height, batch_size: 1 } },
    10: { class_type: 'RandomNoise', inputs: { noise_seed: seed } },
    11: {
      class_type: 'SamplerCustomAdvanced',
      inputs: { noise: ['10', 0], guider: ['6', 0], sampler: ['7', 0], sigmas: ['8', 0], latent_image: ['9', 0] },
    },
    12: { class_type: 'VAEDecode', inputs: { samples: ['11', 0], vae: ['3', 0] } },
    13: { class_type: 'SaveImage', inputs: { images: ['12', 0], filename_prefix: 'corbel' } },
  };
}

async function run(prompt) {
  const res = await fetch(`${HOST}/prompt`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  if (!res.ok) throw new Error(`ComfyUI /prompt ${res.status}: ${await res.text()}`);
  const { prompt_id } = await res.json();
  for (let waited = 0; waited < 600_000; waited += 1000) {
    await new Promise((r) => setTimeout(r, 1000));
    const hist = await (await fetch(`${HOST}/history/${prompt_id}`)).json();
    const entry = hist[prompt_id];
    if (!entry) continue;
    if (entry.status?.status_str === 'error') throw new Error(`ComfyUI error: ${JSON.stringify(entry.status.messages).slice(0, 500)}`);
    const img = Object.values(entry.outputs || {}).flatMap((o) => o.images || [])[0];
    if (!img) continue;
    const q = new URLSearchParams({ filename: img.filename, subfolder: img.subfolder, type: img.type });
    return Buffer.from(await (await fetch(`${HOST}/view?${q}`)).arrayBuffer());
  }
  throw new Error('Timed out waiting for ComfyUI');
}

const { style, images } = JSON.parse(await readFile(path.join(root, 'art-direction', 'prompts.json'), 'utf8'));
const selected = images.filter(
  (i) => (ONLY ? ONLY.split(',').includes(i.id) : true) && (PROVIDER ? i.provider === PROVIDER : true),
);
if (!selected.length) {
  console.error('No images match. Use --only <id[,id]> or --provider local|gemini.');
  process.exit(1);
}

try {
  await fetch(`${HOST}/system_stats`);
} catch {
  console.error(`ComfyUI is not reachable at ${HOST}. Start it with run_nvidia_gpu.bat first.`);
  process.exit(1);
}

for (const item of selected) {
  const size = SIZES[item.aspect];
  if (!size) throw new Error(`Unknown aspect ${item.aspect} for ${item.id}`);
  const dir = path.join(root, 'art-direction', '.raw', 'local', item.id);
  await mkdir(dir, { recursive: true });
  const text = `${style}\n\nScene: ${item.prompt}`;
  for (let n = 0; n < COUNT; n++) {
    const seed = SEED ? Number(SEED) + n : Math.floor(Math.random() * 2 ** 32);
    const t = Date.now();
    const png = await run(workflow(text, size, seed));
    const file = path.join(dir, `${seed}.png`);
    await writeFile(file, png);
    console.log(`${item.id}  seed ${seed}  ${size.join('x')}  ${((Date.now() - t) / 1000).toFixed(1)}s  -> ${path.relative(root, file)}`);
    if (flag('pick') && n === 0) {
      await mkdir(path.join(root, 'art-direction', 'inbox'), { recursive: true });
      await copyFile(file, path.join(root, 'art-direction', 'inbox', `${item.id}.png`));
    }
  }
}
