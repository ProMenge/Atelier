import "server-only";
import { requireAdmin } from "@/lib/auth";
import { mediaUrl } from "@/lib/data";
import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";
import type { LibraryItem } from "./MediaPicker";

// Admin reads go through the admin's own session (RLS shows drafts only at aal2).
// Guests (demo) read with the anonymous client: published rows and the media list only.

export async function db() {
  const ctx = await requireAdmin();
  if (ctx.demo) return createPublicClient()!;
  return createClient();
}

export async function getLibrary(): Promise<LibraryItem[]> {
  const supabase = await db();
  const { data } = await supabase
    .from("media")
    .select("id, src, width, height, blur_data_url, alt")
    .order("created_at", { ascending: false });
  return (data ?? []).map((m) => ({ ...m, url: mediaUrl(m.src) }));
}

export const storageBase = () => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media`;
