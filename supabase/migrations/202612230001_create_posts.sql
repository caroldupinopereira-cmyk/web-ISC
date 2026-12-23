-- Tahap awal Minggu 2: baca publik saja. Hak tulis admin dibuat pada Minggu 3.
begin;

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  locale text not null check (locale in ('tet', 'pt')),
  kind text not null check (kind in ('news', 'announcement', 'activity')),
  slug text not null check (
    char_length(slug) between 1 and 120
    and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
  ),
  title text not null check (char_length(btrim(title)) between 1 and 200),
  summary text not null check (char_length(btrim(summary)) between 1 and 500),
  body text not null check (char_length(btrim(body)) between 1 and 50000),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  constraint posts_publication_time_required check (
    status <> 'published' or published_at is not null
  ),
  constraint posts_locale_slug_unique unique (locale, slug)
);

comment on table public.posts is
  'Konten prototipe ISC; hanya data contoh. body adalah teks biasa, bukan HTML.';

create index posts_public_listing_idx
  on public.posts (locale, kind, published_at desc)
  where status = 'published';

alter table public.posts enable row level security;

-- Jangan bergantung pada default grants milik proyek Supabase.
revoke all on public.posts from public, anon, authenticated;
grant select on public.posts to anon, authenticated;

create policy "read_published_posts"
  on public.posts for select
  to anon, authenticated
  using (status = 'published' and published_at <= now());

-- Tidak ada INSERT/UPDATE/DELETE untuk anon atau authenticated.
-- Jangan tambahkan hak tulis hanya berdasarkan status login.
commit;
