-- Corbel & Ash: admins, media library, helpers.
-- There is no public sign-up: every account is a studio admin added by hand (docs/SETUP.md).

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

-- Is the caller an admin who has passed two-step verification in this session?
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admins a where a.user_id = (select auth.uid()))
     and coalesce((select auth.jwt() ->> 'aal'), '') = 'aal2';
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- An admin may see their own row (used to route them to the 2FA step); nobody writes through the API.
create policy "admins: read own row" on public.admins
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.touch_updated_at()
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

create policy "media: public read" on public.media for select to anon, authenticated using (true);
create policy "media: admin insert" on public.media for insert to authenticated with check ((select public.is_admin()));
create policy "media: admin update" on public.media for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "media: admin delete" on public.media for delete to authenticated using ((select public.is_admin()));

-- Storage: public bucket for uploaded images; only admins at aal2 can write.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/webp', 'image/jpeg', 'image/png', 'image/avif'])
on conflict (id) do nothing;

create policy "media bucket: admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));
create policy "media bucket: admin update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()))
  with check (bucket_id = 'media' and (select public.is_admin()));
create policy "media bucket: admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
