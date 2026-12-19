-- Corbel & Ash: admins, media library, helpers.
-- There is no public sign-up: every account is a studio admin added by hand (docs/SETUP.md).

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

-- Helpers live in a schema the Data API does not expose, so they are not callable as /rpc endpoints.
create schema if not exists private;
grant usage on schema private to anon, authenticated;

-- Is the caller an admin who has passed two-step verification in this session?
create or replace function private.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins a where a.user_id = (select auth.uid()))
     and coalesce((select auth.jwt() ->> 'aal'), '') = 'aal2';
$$;
revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

-- An admin may see their own row (used to route them to the 2FA step); nobody writes through the API.
create policy "admins: read own row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function private.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- Every image the site shows: generated files shipped in /public, or uploads in the "media" bucket.
create table public.media (
  id uuid primary key default gen_random_uuid(),
  -- "/images/generated/x.webp" for shipped files, or a storage path "uploads/<uuid>.webp" in bucket "media".
  src text not null unique,
  width int not null check (width > 0),
  height int not null check (height > 0),
  blur_data_url text,
  alt text not null default '' check (char_length(alt) <= 300),
  created_at timestamptz not null default now()
);
alter table public.media enable row level security;

-- Media metadata (src, alt) is public, including images only a draft uses so far. Accepted: alt
-- text describes the picture, and the files themselves are public URLs anyway.
create policy "media: public read" on public.media for select to anon, authenticated using (true);
create policy "media: admin insert" on public.media for insert to authenticated with check ((select private.is_admin()));
create policy "media: admin update" on public.media for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "media: admin delete" on public.media for delete to authenticated using ((select private.is_admin()));

-- Storage: public bucket for uploaded images; only admins at aal2 can write.
-- Uploads are resized to WebP in the browser before they are sent (max 2400 px, well under 2 MB).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 2097152, array['image/webp', 'image/avif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Files are served through public URLs, so there is no public SELECT policy (that would allow
-- listing the bucket). Admins need SELECT to delete and replace files.
create policy "media bucket: admin read" on storage.objects for select to authenticated
  using (bucket_id = 'media' and (select private.is_admin()));
create policy "media bucket: admin insert" on storage.objects for insert to authenticated
  with check (
    bucket_id = 'media' and (select private.is_admin())
    and (storage.foldername(name))[1] = 'uploads' and storage.extension(name) in ('webp', 'avif')
  );
create policy "media bucket: admin update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (select private.is_admin()))
  with check (
    bucket_id = 'media' and (select private.is_admin())
    and (storage.foldername(name))[1] = 'uploads' and storage.extension(name) in ('webp', 'avif')
  );
create policy "media bucket: admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select private.is_admin()));
