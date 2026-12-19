import "server-only";
import { mediaUrl } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import type { LibraryItem } from "./MediaPicker";

// Admin reads go through the admin's own session (RLS shows drafts only at aal2).

export async function getLibrary(): Promise<LibraryItem[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("media")
    .select("id, src, width, height, blur_data_url, alt")
    .order("created_at", { ascending: false });
  return (data ?? []).map((m) => ({ ...m, url: mediaUrl(m.src) }));
}

export const storageBase = () => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media`;

export async function db() {
  return createClient();
}
