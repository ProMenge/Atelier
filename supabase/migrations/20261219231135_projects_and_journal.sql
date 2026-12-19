-- Projects and journal entries. Public reads see published rows only; admins at aal2 see and edit everything.

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  sort int not null default 0,
  title text not null check (char_length(title) between 1 and 120),
  place text not null,
  country text not null,
  year int not null check (year between 1900 and 2100),
  status text not null default 'Completed' check (status in ('Completed', 'On site')),
  type text not null check (type in ('house', 'public', 'stay')),
  programme text not null default '',
  area text not null default '',
  plot text,
  materials text not null default '',
  team text not null default '',
  lead text not null default '' check (char_length(lead) <= 600),
  -- [{ "heading": "...", "body": "..." }]
  story jsonb not null default '[]'::jsonb check (jsonb_typeof(story) = 'array'),
  credits text not null default '',
  cover_id uuid references public.media (id) on delete set null,
  hero_id uuid references public.media (id) on delete set null,
  plan_id uuid references public.media (id) on delete set null,
  band_id uuid references public.media (id) on delete set null,
  gallery uuid[] not null default '{}',
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index projects_published_sort on public.projects (published, sort);
alter table public.projects enable row level security;

create policy "projects: public reads published" on public.projects
  for select to anon, authenticated using (published or (select private.is_admin()));
create policy "projects: admin insert" on public.projects
  for insert to authenticated with check ((select private.is_admin()));
create policy "projects: admin update" on public.projects
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "projects: admin delete" on public.projects
  for delete to authenticated using ((select private.is_admin()));

create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind text not null check (kind in ('Essay', 'Process', 'Site notes')),
  title text not null check (char_length(title) between 1 and 160),
  summary text not null default '' check (char_length(summary) <= 400),
  -- Paragraphs separated by a blank line.
  body text not null default '',
  minutes int not null default 3 check (minutes between 1 and 60),
  image_id uuid references public.media (id) on delete set null,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index journal_published_date on public.journal_entries (published, published_at desc);
alter table public.journal_entries enable row level security;

create policy "journal: public reads published" on public.journal_entries
  for select to anon, authenticated using (published or (select private.is_admin()));
create policy "journal: admin insert" on public.journal_entries
  for insert to authenticated with check ((select private.is_admin()));
create policy "journal: admin update" on public.journal_entries
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "journal: admin delete" on public.journal_entries
  for delete to authenticated using ((select private.is_admin()));

create trigger projects_touch before update on public.projects
  for each row execute function private.touch_updated_at();
create trigger journal_touch before update on public.journal_entries
  for each row execute function private.touch_updated_at();

-- Publishing stamps published_at once.
create or replace function private.publish_stamp()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.published and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end $$;
create trigger projects_publish_stamp before insert or update of published on public.projects
  for each row execute function private.publish_stamp();
create trigger journal_publish_stamp before insert or update of published on public.journal_entries
  for each row execute function private.publish_stamp();
