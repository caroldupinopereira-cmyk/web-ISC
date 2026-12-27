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
select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000000099","role":"authenticated"}', true);
do $$
declare affected integer;
begin
  if (select count(*) from public.posts where slug like 'rls-fixture-%') <> 1 then
    raise exception 'FAIL: authenticated dapat melihat draf/jadwal mendatang, atau tidak dapat membaca konten terbit';
  end if;
  -- Hak SQL diberikan untuk RLS admin; pengguna biasa tetap ditolak policy.
  begin
    insert into public.posts (locale, kind, slug, title, summary, body)
      values ('tet', 'news', 'rls-fixture-forbidden', 'CONTOH', 'CONTOH', 'CONTOH');
    raise exception 'FAIL: authenticated biasa dapat insert';
  exception when insufficient_privilege then null;
  end;
  update public.posts set title = 'FORBIDDEN' where slug = 'rls-fixture-visible';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: authenticated biasa dapat update'; end if;
  delete from public.posts where slug = 'rls-fixture-visible';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: authenticated biasa dapat delete'; end if;
end $$;
reset role;

rollback;
