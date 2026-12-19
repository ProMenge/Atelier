-- Enquiries from the contact form. Inserted only by the server (secret key) after a Turnstile check;
-- there is deliberately no anon insert policy. Admins at aal2 read, mark and delete them.

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 200 and position('@' in email) > 1),
  type text not null check (type in ('house', 'restoration', 'public', 'stay')),
  message text not null check (char_length(message) between 20 and 4000),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
create index contact_messages_created on public.contact_messages (created_at desc);
alter table public.contact_messages enable row level security;

create policy "messages: admin read" on public.contact_messages
  for select to authenticated using ((select private.is_admin()));
create policy "messages: admin update" on public.contact_messages
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "messages: admin delete" on public.contact_messages
  for delete to authenticated using ((select private.is_admin()));

-- Only the "handled" flag may change after a message arrives.
revoke update on public.contact_messages from authenticated;
grant update (handled) on public.contact_messages to authenticated;

-- RLS does not cover TRUNCATE; the Data API cannot send it, but take it away anyway.
revoke truncate on all tables in schema public from anon, authenticated;
