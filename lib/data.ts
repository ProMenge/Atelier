import "server-only";
import { cache } from "react";
import { hasSupabase } from "@/lib/env";
import { img, type Img } from "@/lib/images";
import { createPublicClient } from "@/lib/supabase/public";
import * as sample from "@/lib/content";
import type { JournalKind, ProjectType } from "@/lib/content";

// Public content. Reads published rows from Supabase once it is configured, and the sample
// content in lib/content.ts before that (or if the database cannot be reached).

export type ProjectView = Omit<sample.Project, "cover" | "hero" | "gallery" | "plan" | "band"> & {
  id?: string;
  cover: Img;
  hero: Img;
  gallery: Img[];
  plan?: Img;
  band?: Img;
};
export type EntryView = Omit<sample.Entry, "image"> & { id?: string; image: Img };

type MediaRow = { id: string; src: string; width: number; height: number; blur_data_url: string | null; alt: string };

/** Public URL of a media row: shipped files keep their path, uploads live in the "media" bucket. */
export function mediaUrl(src: string) {
  if (src.startsWith("/") || src.startsWith("http")) return src;
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/media/${src}`;
}

export function toImg(row: MediaRow): Img {
  return {
    id: row.id,
    src: mediaUrl(row.src),
    width: row.width,
    height: row.height,
    blurDataURL: row.blur_data_url ?? undefined,
    alt: row.alt,
  };
}

const fromSample = {
  projects: (): ProjectView[] =>
    sample.projects.map((p) => ({
      ...p,
      cover: img(p.cover),
      hero: img(p.hero),
      gallery: p.gallery.map(img),
      plan: p.plan && img(p.plan),
      band: p.band && img(p.band),
    })),
  journal: (): EntryView[] => sample.journal.map((e) => ({ ...e, image: img(e.image) })),
};

const MISSING: Img = { src: "/images/generated/studio-interior.webp", width: 2400, height: 1600, alt: "" };

const loadMedia = cache(async () => {
  const db = createPublicClient()!;
  const { data, error } = await db.from("media").select("id, src, width, height, blur_data_url, alt");
  if (error) throw error;
  return new Map((data as MediaRow[]).map((m) => [m.id, toImg(m)]));
});

export const getProjects = cache(async (): Promise<ProjectView[]> => {
  if (!hasSupabase()) return fromSample.projects();
  try {
    const db = createPublicClient()!;
    const [{ data, error }, media] = await Promise.all([
      db.from("projects").select("*").eq("published", true).order("sort").order("year", { ascending: false }),
      loadMedia(),
    ]);
    if (error) throw error;
    const m = (id: string | null) => (id ? media.get(id) : undefined);
    return (data ?? []).map((r, i) => ({
      id: r.id,
      slug: r.slug,
      number: i + 1,
      title: r.title,
      place: r.place,
      country: r.country,
      year: r.year,
      status: r.status,
      type: r.type as ProjectType,
      programme: r.programme,
      area: r.area,
      plot: r.plot ?? undefined,
      materials: r.materials,
      team: r.team,
      lead: r.lead,
      story: Array.isArray(r.story) ? r.story : [],
      credits: r.credits,
      cover: m(r.cover_id) ?? m(r.hero_id) ?? MISSING,
      hero: m(r.hero_id) ?? m(r.cover_id) ?? MISSING,
      gallery: (r.gallery as string[]).map(m).filter((x): x is Img => Boolean(x)),
      plan: m(r.plan_id),
      band: m(r.band_id),
    }));
  } catch (error) {
    console.error("Supabase projects failed, using sample content", error);
    return fromSample.projects();
  }
});

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

export async function getNextProject(slug: string) {
  const all = await getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  return all[(i + 1) % all.length];
}

export const getJournal = cache(async (): Promise<EntryView[]> => {
  if (!hasSupabase()) return fromSample.journal();
  try {
    const db = createPublicClient()!;
    const [{ data, error }, media] = await Promise.all([
      db.from("journal_entries").select("*").eq("published", true).order("published_at", { ascending: false }),
      loadMedia(),
    ]);
    if (error) throw error;
    return (data ?? []).map((r) => ({
      id: r.id,
      slug: r.slug,
      kind: r.kind as JournalKind,
      date: r.published_at ?? r.created_at,
      minutes: r.minutes,
      title: r.title,
      summary: r.summary,
      image: (r.image_id && media.get(r.image_id)) || MISSING,
      body: String(r.body)
        .split(/\n\s*\n/)
        .map((s) => s.trim())
        .filter(Boolean),
    }));
  } catch (error) {
    console.error("Supabase journal failed, using sample content", error);
    return fromSample.journal();
  }
});

export async function getEntry(slug: string) {
  return (await getJournal()).find((e) => e.slug === slug);
}
