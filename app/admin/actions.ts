"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

// Every action checks the admin + aal2 again (requireAdmin) and then writes with the admin's own
// session, so RLS applies as a second check. Nothing here uses the secret key.
// Guests (demo) get the same validation, then each action stops before touching the database.

export type FormState = { error?: string; fields?: Record<string, string>; attempt: number };

// z.guid(), not z.uuid(): seeded media ids are md5 hashes cast to uuid, valid for Postgres but not
// RFC 9562 version/variant, which z.uuid() enforces since zod 4.
const uuid = z.guid();
const optionalUuid = z.union([z.literal("").transform(() => null), uuid]);
const slug = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens.");
const checkbox = z.union([z.literal("on"), z.literal(""), z.null()]).transform((v) => v === "on");
const ids = z
  .string()
  .transform((s) => s.split(",").filter(Boolean))
  .pipe(z.array(uuid).max(12, "Twelve images at most."));

function fail(error: z.ZodError, attempt: number): FormState {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) fields[String(issue.path[0])] ??= issue.message;
  return { error: "Some fields need another look.", fields, attempt };
}

function dbError(error: { code?: string; message: string }, attempt: number): FormState {
  if (error.code === "23505") return { error: "That slug is already taken.", fields: { slug: "Already used by another entry." }, attempt };
  console.error("admin write failed", error.code, error.message);
  return { error: "The database refused the change. Try again, or sign in again if it keeps happening.", attempt };
}

/** Public pages are cached for an hour; refresh them all after any content change. */
function refreshSite() {
  revalidatePath("/", "layout");
}

const ProjectInput = z.object({
  slug,
  title: z.string().trim().min(1, "Give the project a title.").max(120),
  sort: z.coerce.number().int().min(0).max(999),
  place: z.string().trim().min(1, "Where is it?").max(80),
  country: z.string().trim().min(1, "Which country?").max(80),
  year: z.coerce.number().int().min(1900).max(2100),
  status: z.enum(["Completed", "On site"]),
  type: z.enum(["house", "public", "stay"]),
  programme: z.string().trim().max(200),
  area: z.string().trim().max(40),
  plot: z.string().trim().max(80).transform((v) => v || null),
  materials: z.string().trim().max(200),
  team: z.string().trim().max(200),
  lead: z.string().trim().max(600, "Keep the lead under 600 characters."),
  credits: z.string().trim().max(600),
  story: z
    .string()
    .transform((s, ctx) => {
      try {
        return JSON.parse(s) as unknown;
      } catch {
        ctx.addIssue({ code: "custom", message: "The story could not be read." });
        return z.NEVER;
      }
    })
    .pipe(z.array(z.object({ heading: z.string().trim().max(160), body: z.string().trim().max(3000) })).max(8))
    .transform((rows) => rows.filter((r) => r.heading || r.body)),
  cover_id: optionalUuid,
  hero_id: optionalUuid,
  plan_id: optionalUuid,
  band_id: optionalUuid,
  gallery: ids,
  published: checkbox,
});

export async function saveProject(prev: FormState, form: FormData): Promise<FormState> {
  const attempt = prev.attempt + 1;
  const { demo } = await requireAdmin("/admin/projects");
  const id = String(form.get("id") ?? "");
  const parsed = ProjectInput.safeParse(Object.fromEntries(Object.keys(ProjectInput.shape).map((k) => [k, form.get(k) ?? ""])));
  if (!parsed.success) return fail(parsed.error, attempt);
  if (parsed.data.published && !parsed.data.hero_id) {
    return { error: "A published project needs a hero image.", fields: { hero_id: "Choose an image." }, attempt };
  }
  if (demo) redirect("/admin/projects?demo=saved");

  const supabase = await createClient();
  const { error } = id
    ? await supabase.from("projects").update(parsed.data).eq("id", uuid.parse(id))
    : await supabase.from("projects").insert(parsed.data);
  if (error) return dbError(error, attempt);
  refreshSite();
  redirect("/admin/projects?saved=1");
}

export async function deleteProject(form: FormData) {
  if ((await requireAdmin("/admin/projects")).demo) redirect("/admin/projects?demo=deleted");
  const supabase = await createClient();
  await supabase.from("projects").delete().eq("id", uuid.parse(form.get("id")));
  refreshSite();
  redirect("/admin/projects?deleted=1");
}

const EntryInput = z.object({
  slug,
  title: z.string().trim().min(1, "Give the entry a title.").max(160),
  kind: z.enum(["Essay", "Process", "Site notes"]),
  summary: z.string().trim().max(400, "Keep the summary under 400 characters."),
  body: z.string().trim().max(20000),
  minutes: z.coerce.number().int().min(1).max(60),
  image_id: optionalUuid,
  published: checkbox,
});

export async function saveEntry(prev: FormState, form: FormData): Promise<FormState> {
  const attempt = prev.attempt + 1;
  const { demo } = await requireAdmin("/admin/journal");
  const id = String(form.get("id") ?? "");
  const parsed = EntryInput.safeParse(Object.fromEntries(Object.keys(EntryInput.shape).map((k) => [k, form.get(k) ?? ""])));
  if (!parsed.success) return fail(parsed.error, attempt);
  if (parsed.data.published && !parsed.data.image_id) {
    return { error: "A published entry needs an image.", fields: { image_id: "Choose an image." }, attempt };
  }
  if (demo) redirect("/admin/journal?demo=saved");

  const supabase = await createClient();
  const { error } = id
    ? await supabase.from("journal_entries").update(parsed.data).eq("id", uuid.parse(id))
    : await supabase.from("journal_entries").insert(parsed.data);
  if (error) return dbError(error, attempt);
  refreshSite();
  redirect("/admin/journal?saved=1");
}

export async function deleteEntry(form: FormData) {
  if ((await requireAdmin("/admin/journal")).demo) redirect("/admin/journal?demo=deleted");
  const supabase = await createClient();
  await supabase.from("journal_entries").delete().eq("id", uuid.parse(form.get("id")));
  refreshSite();
  redirect("/admin/journal?deleted=1");
}

const MediaInput = z.object({
  src: z.string().regex(/^uploads\/[0-9a-f-]{36}\.(webp|avif)$/),
  width: z.number().int().min(1).max(4000),
  height: z.number().int().min(1).max(4000),
  blur_data_url: z.string().startsWith("data:image/").max(4000),
  alt: z.string().trim().min(1, "Describe the image for people who can't see it.").max(300),
});
export type MediaRow = { id: string; src: string; width: number; height: number; blur_data_url: string | null; alt: string };

/** Records an image the browser has already resized and uploaded to the media bucket. */
export async function registerMedia(input: z.input<typeof MediaInput>): Promise<{ row?: MediaRow; error?: string }> {
  if ((await requireAdmin("/admin")).demo) return { error: "Demo mode: uploads stay in your browser." };
  const parsed = MediaInput.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid image." };
  const supabase = await createClient();
  const { data, error } = await supabase.from("media").insert(parsed.data).select("id, src, width, height, blur_data_url, alt").single();
  if (error) {
    await supabase.storage.from("media").remove([parsed.data.src]);
    return { error: "The image was uploaded but could not be saved. Try again." };
  }
  return { row: data };
}

export async function setHandled(form: FormData) {
  if ((await requireAdmin("/admin/messages")).demo) redirect("/admin/messages?demo=handled");
  const supabase = await createClient();
  await supabase
    .from("contact_messages")
    .update({ handled: form.get("handled") === "true" })
    .eq("id", uuid.parse(form.get("id")));
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function deleteMessage(form: FormData) {
  if ((await requireAdmin("/admin/messages")).demo) redirect("/admin/messages?demo=deleted");
  const supabase = await createClient();
  await supabase.from("contact_messages").delete().eq("id", uuid.parse(form.get("id")));
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}
