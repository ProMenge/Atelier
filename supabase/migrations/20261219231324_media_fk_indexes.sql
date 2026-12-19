-- Covering indexes for the image foreign keys (Supabase performance advisor 0001), so deleting
-- a media row does not scan projects and journal entries.
create index projects_cover_id on public.projects (cover_id);
create index projects_hero_id on public.projects (hero_id);
create index projects_plan_id on public.projects (plan_id);
create index projects_band_id on public.projects (band_id);
create index journal_entries_image_id on public.journal_entries (image_id);
