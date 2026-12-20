"use client";

import { createClient } from "@/lib/supabase/browser";
import { DEMO_COOKIE } from "@/lib/demo-cookie";
import { registerMedia, type MediaRow } from "./actions";

const MAX_SIDE = 2400;
const MAX_BYTES = 2 * 1024 * 1024;

function toBlob(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", quality));
}

/**
 * Resizes an image to at most 2400 px on its long side, encodes it as WebP, uploads it to the
 * "media" bucket with the admin's session (RLS checks aal2) and records it in public.media.
 * Resizing here keeps uploads small and spares Vercel's image optimisation quota.
 */
export async function uploadImage(file: File, alt: string): Promise<{ row?: MediaRow; url?: string; error?: string }> {
  if (!file.type.startsWith("image/")) return { error: "Choose an image file." };
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return { error: "This browser can't read that image. Try a JPEG or PNG." };
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);

  let blob: Blob | null = null;
  for (const q of [0.82, 0.72, 0.6]) {
    blob = await toBlob(canvas, q);
    if (blob && blob.size <= MAX_BYTES) break;
  }
  if (!blob || blob.type !== "image/webp") return { error: "This browser can't save WebP images. Try Chrome, Edge or Firefox." };
  if (blob.size > MAX_BYTES) return { error: "The image is still over 2 MB after resizing." };

  const tiny = document.createElement("canvas");
  tiny.width = 16;
  tiny.height = Math.max(1, Math.round((16 * height) / width));
  tiny.getContext("2d")!.drawImage(bitmap, 0, 0, tiny.width, tiny.height);
  const blur = tiny.toDataURL("image/webp", 0.5);
  bitmap.close();

  // Guests: the image is resized and encoded as usual, then kept in this tab instead of uploaded.
  if (document.cookie.split("; ").includes(`${DEMO_COOKIE}=1`)) {
    const id = crypto.randomUUID();
    return { row: { id, src: `demo/${id}.webp`, width, height, blur_data_url: blur, alt }, url: URL.createObjectURL(blob) };
  }

  const src = `uploads/${crypto.randomUUID()}.webp`;
  const { error } = await createClient().storage.from("media").upload(src, blob, { contentType: "image/webp", cacheControl: "31536000" });
  if (error) return { error: "The upload failed. Check that you are still signed in." };
  return registerMedia({ src, width, height, blur_data_url: blur, alt });
}
