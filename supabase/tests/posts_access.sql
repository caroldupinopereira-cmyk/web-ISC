-- Jalankan setelah migrasi di database pengembangan sebagai pemilik tabel.
-- Semua fixture berada dalam transaksi yang di-rollback.
begin;

insert into public.posts (locale, kind, slug, title, summary, body, status, published_at)
values
  ('tet', 'news', 'rls-fixture-visible', 'CONTOH', 'CONTOH', 'CONTOH', 'published', now() - interval '1 day'),
  ('tet', 'news', 'rls-fixture-draft', 'CONTOH', 'CONTOH', 'CONTOH', 'draft', null),
  ('tet', 'news', 'rls-fixture-future', 'CONTOH', 'CONTOH', 'CONTOH', 'published', now() + interval '1 day');

-- Ulangi pemeriksaan sebagai pengunjung dan pengguna login biasa.
set local role anon;
do $$
begin
  if (select count(*) from public.posts where slug like 'rls-fixture-%') <> 1 then
    raise exception 'FAIL: anon dapat melihat draf/jadwal mendatang, atau tidak dapat membaca konten terbit';
  end if;
  if has_table_privilege(current_user, 'public.posts', 'INSERT')
     or has_table_privilege(current_user, 'public.posts', 'UPDATE')
     or has_table_privilege(current_user, 'public.posts', 'DELETE')
     or has_table_privilege(current_user, 'public.posts', 'TRUNCATE') then
    raise exception 'FAIL: anon memiliki hak tulis';
  end if;
end $$;
reset role;

set local role authenticated;
do $$
begin
  if (select count(*) from public.posts where slug like 'rls-fixture-%') <> 1 then
    raise exception 'FAIL: authenticated dapat melihat draf/jadwal mendatang, atau tidak dapat membaca konten terbit';
  end if;
  if has_table_privilege(current_user, 'public.posts', 'INSERT')
     or has_table_privilege(current_user, 'public.posts', 'UPDATE')
     or has_table_privilege(current_user, 'public.posts', 'DELETE')
     or has_table_privilege(current_user, 'public.posts', 'TRUNCATE') then
    raise exception 'FAIL: authenticated biasa memiliki hak tulis';
  end if;
end $$;
reset role;

rollback;
