// Row Level Security tests. Runs every migration plus the seed in PGlite (Postgres in WebAssembly)
// with minimal stand-ins for Supabase's auth and storage schemas, then checks who can do what.
// Run: npm run test:db
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PGlite } from '@electric-sql/pglite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const db = new PGlite();

const ADMIN = '00000000-0000-4000-8000-000000000001';
const OTHER = '00000000-0000-4000-8000-000000000002';

const STUBS = `
  create role anon nologin;
  create role authenticated nologin;
  create schema auth;
  create table auth.users (id uuid primary key, email text);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  create function auth.jwt() returns jsonb language sql stable as
    $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
  create schema storage;
  create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
  create function storage.foldername(name text) returns text[] language sql immutable as
    $$ select (string_to_array(name, '/'))[1:array_length(string_to_array(name, '/'), 1) - 1] $$;
  create function storage.extension(name text) returns text language sql immutable as
    $$ select lower(reverse(split_part(reverse(name), '.', 1))) $$;
  alter table storage.objects enable row level security;
  grant usage on schema public, auth, storage to anon, authenticated;
  grant all on storage.objects to anon, authenticated;
  -- Supabase grants table privileges to the API roles by default; RLS does the filtering.
  alter default privileges in schema public grant all on tables to anon, authenticated;
`;

before(async () => {
  await db.exec(STUBS);
  const dir = path.join(root, 'supabase', 'migrations');
  for (const file of (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort()) {
    await db.exec(await readFile(path.join(dir, file), 'utf8'));
  }
  await db.exec(await readFile(path.join(root, 'supabase', 'seed.sql'), 'utf8'));
  await db.exec(`insert into auth.users values ('${ADMIN}', 'admin@example.com'), ('${OTHER}', 'other@example.com');
                 insert into public.admins (user_id) values ('${ADMIN}');`);
});

/** Run SQL as an API role. who: 'anon' | { id, aal } */
async function as(who, sql, params) {
  await db.exec('reset role');
  if (who === 'anon') {
    await db.exec(`select set_config('request.jwt.claim.sub', '', false), set_config('request.jwt.claims', '{}', false); set role anon;`);
  } else {
    const claims = JSON.stringify({ sub: who.id, aal: who.aal, role: 'authenticated' });
    await db.exec(`select set_config('request.jwt.claim.sub', '${who.id}', false), set_config('request.jwt.claims', '${claims}', false); set role authenticated;`);
  }
  try {
    return await db.query(sql, params);
  } finally {
    await db.exec('reset role');
  }
}
const admin2 = { id: ADMIN, aal: 'aal2' };
const admin1 = { id: ADMIN, aal: 'aal1' };
const other2 = { id: OTHER, aal: 'aal2' };
const denied = (p) => assert.rejects(p, /row-level security|permission denied/);

test('is_admin is not in an API schema', async () => {
  const { rows } = await db.query(`select n.nspname from pg_proc p join pg_namespace n on n.oid = p.pronamespace where p.proname = 'is_admin'`);
  assert.deepEqual(rows.map((r) => r.nspname), ['private']);
});

// Seed sizes, read once: the sample content grows, the rules under test do not.
const seed = { p: 0, j: 0, m: 0 };

test('seed loads the sample content, all of it published', async () => {
  const { rows } = await db.query(`select (select count(*) from public.projects)::int p, (select count(*) from public.journal_entries)::int j,
    (select count(*) from public.media)::int m, (select count(*) from public.projects where not published)::int pd,
    (select count(*) from public.journal_entries where not published)::int jd`);
  const { p, j, m, pd, jd } = rows[0];
  assert.ok(p >= 6 && j >= 3 && m >= 22, `seed looks empty: ${JSON.stringify(rows[0])}`);
  assert.deepEqual({ pd, jd }, { pd: 0, jd: 0 }, 'the seed publishes everything');
  Object.assign(seed, { p, j, m });
});

test('anon reads published projects, journal and media only', async () => {
  await db.exec(`insert into public.projects (slug, title, place, country, year, type) values ('draft-house', 'Draft', 'X', 'Y', 2026, 'house');
                 insert into public.journal_entries (slug, kind, title) values ('draft-note', 'Essay', 'Draft');`);
  assert.equal((await as('anon', 'select slug from public.projects')).rows.length, seed.p);
  assert.equal((await as('anon', 'select slug from public.journal_entries')).rows.length, seed.j);
  assert.equal((await as('anon', 'select id from public.media')).rows.length, seed.m);
});

test('anon and plain users cannot write content', async () => {
  for (const who of ['anon', other2, admin1]) {
    await denied(as(who, `insert into public.projects (slug, title, place, country, year, type) values ('x-${typeof who === 'string' ? who : who.aal}', 'X', 'X', 'X', 2026, 'house')`));
    const upd = await as(who, `update public.projects set title = 'Hacked' where slug = 'casa-talude' returning id`);
    assert.equal(upd.rows.length, 0, 'update must touch no rows');
    const del = await as(who, `delete from public.journal_entries returning id`);
    assert.equal(del.rows.length, 0, 'delete must touch no rows');
    await denied(as(who, `insert into public.media (src, width, height) values ('/x-${Math.random()}.webp', 1, 1)`));
    assert.equal((await as(who, `update public.media set alt = 'Hacked' returning id`)).rows.length, 0);
    assert.equal((await as(who, `delete from public.media returning id`)).rows.length, 0);
  }
});

test('an admin without 2FA in this session (aal1) sees no drafts and cannot write', async () => {
  assert.equal((await as(admin1, 'select slug from public.projects')).rows.length, seed.p);
  assert.equal((await as(admin1, 'select slug from public.journal_entries')).rows.length, seed.j);
});

test('an admin at aal2 sees drafts and can create, edit and delete', async () => {
  assert.equal((await as(admin2, 'select slug from public.projects')).rows.length, seed.p + 1, 'plus the draft');
  assert.equal((await as(admin2, 'select slug from public.journal_entries')).rows.length, seed.j + 1, 'plus the draft');
  await as(admin2, `insert into public.projects (slug, title, place, country, year, type) values ('new-house', 'New', 'Lisbon', 'Portugal', 2026, 'house')`);
  const upd = await as(admin2, `update public.projects set published = true where slug = 'new-house' returning published_at`);
  assert.ok(upd.rows[0].published_at, 'publishing stamps published_at');
  assert.equal((await as(admin2, `delete from public.projects where slug = 'new-house' returning id`)).rows.length, 1);
  await as(admin2, `insert into public.media (src, width, height, alt) values ('uploads/test.webp', 10, 10, 'Test')`);
});

test('contact messages: nobody inserts through the API; admins read and mark handled only', async () => {
  const insert = `insert into public.contact_messages (name, email, type, message) values ('Ana', 'ana@example.com', 'house', 'A small house on a slope near Sintra.')`;
  for (const who of ['anon', other2, admin2]) await denied(as(who, insert));
  await db.exec(insert); // the server inserts with the secret key (bypasses RLS)
  assert.equal((await as('anon', 'select id from public.contact_messages')).rows.length, 0);
  for (const who of [other2, admin1]) {
    assert.equal((await as(who, 'select id from public.contact_messages')).rows.length, 0);
    assert.equal((await as(who, 'update public.contact_messages set handled = true returning id')).rows.length, 0);
    assert.equal((await as(who, 'delete from public.contact_messages returning id')).rows.length, 0);
  }
  assert.equal((await as(admin2, 'select id from public.contact_messages')).rows.length, 1);
  assert.equal((await as(admin2, 'update public.contact_messages set handled = true returning id')).rows.length, 1);
  await denied(as(admin2, `update public.contact_messages set message = 'changed'`));
  assert.equal((await as(admin2, 'delete from public.contact_messages returning id')).rows.length, 1);
});

test('storage: only admins at aal2 upload, change and delete files in the media bucket', async () => {
  const put = `insert into storage.objects (bucket_id, name) values ('media', 'uploads/a.webp')`;
  for (const who of ['anon', other2, admin1]) await denied(as(who, put));
  await as(admin2, put);
  for (const who of ['anon', other2, admin1]) {
    assert.equal((await as(who, `select id from storage.objects`)).rows.length, 0, 'nobody else lists the bucket');
    assert.equal((await as(who, `update storage.objects set name = 'uploads/b.webp' returning id`)).rows.length, 0);
    assert.equal((await as(who, `delete from storage.objects returning id`)).rows.length, 0);
  }
  // Uploads must be WebP/AVIF under uploads/.
  await denied(as(admin2, `insert into storage.objects (bucket_id, name) values ('media', 'uploads/a.svg')`));
  await denied(as(admin2, `insert into storage.objects (bucket_id, name) values ('media', 'other/a.webp')`));
  assert.equal((await as(admin2, `select id from storage.objects`)).rows.length, 1);
  assert.equal((await as(admin2, `delete from storage.objects returning id`)).rows.length, 1);
  const bucket = (await db.query(`select public from storage.buckets where id = 'media'`)).rows[0];
  assert.equal(bucket.public, true);
});

test('admins table: a user sees only their own row and nobody writes through the API', async () => {
  assert.equal((await as(admin1, 'select user_id from public.admins')).rows.length, 1);
  assert.equal((await as(other2, 'select user_id from public.admins')).rows.length, 0);
  assert.equal((await as('anon', 'select user_id from public.admins')).rows.length, 0);
  await denied(as(other2, `insert into public.admins (user_id) values ('${OTHER}')`));
});
