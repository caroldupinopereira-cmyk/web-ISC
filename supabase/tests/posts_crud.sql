-- Setelah ketiga migrasi, jalankan sebagai pemilik database pengembangan.
-- Semua akun dan konten fixture dibatalkan di akhir.
begin;
select set_config('test.admin_id', gen_random_uuid()::text, true);
select set_config('test.other_id', gen_random_uuid()::text, true);
select set_config('test.slug', 'crud-' || gen_random_uuid()::text, true);
insert into auth.users (id, email) values
  (current_setting('test.admin_id')::uuid, current_setting('test.admin_id') || '@example.invalid'),
  (current_setting('test.other_id')::uuid, current_setting('test.other_id') || '@example.invalid');
insert into public.admin_users (user_id) values (current_setting('test.admin_id')::uuid);

set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub', current_setting('test.admin_id'), 'role', 'authenticated')::text, true);
do $$
declare post_id uuid; old_version integer; new_version integer; affected integer;
begin
  insert into public.posts (locale, kind, slug, title, summary, body, status)
    values ('tet', 'news', current_setting('test.slug'), 'CONTOH', 'CONTOH', 'CONTOH', 'draft')
    returning id, version into post_id, old_version;
  perform set_config('test.post_id', post_id::text, true);
  if old_version <> 1 then raise exception 'FAIL: versi awal'; end if;
  update public.posts set title = 'CONTOH EDIT' where id = post_id and version = old_version returning version into new_version;
  if new_version <> old_version + 1 then raise exception 'FAIL: versi tidak bertambah'; end if;
  update public.posts set title = 'STALE' where id = post_id and version = old_version;
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: edit lama menimpa perubahan baru'; end if;
  delete from public.posts where id = post_id and version = old_version;
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: versi lama dapat menghapus'; end if;
  begin
    update public.posts set version = 99 where id = post_id;
    raise exception 'FAIL: admin dapat mengatur versi secara langsung';
  exception when insufficient_privilege then null;
  end;
  begin
    update public.posts set kind = 'activity' where id = post_id;
    raise exception 'FAIL: berita dapat diubah menjadi kegiatan';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.posts (locale, kind, slug, title, summary, body)
      values ('pt', 'activity', current_setting('test.slug'), 'CONTOH', 'CONTOH', 'CONTOH');
    raise exception 'FAIL: admin editorial dapat menulis kegiatan';
  exception when insufficient_privilege then null;
  end;
end $$;

select set_config('request.jwt.claims', json_build_object('sub', current_setting('test.other_id'), 'role', 'authenticated')::text, true);
do $$ declare affected integer; begin
  if exists (select 1 from public.posts where id = current_setting('test.post_id')::uuid) then
    raise exception 'FAIL: pengguna biasa melihat draf';
  end if;
  update public.posts set title = 'FORBIDDEN' where id = current_setting('test.post_id')::uuid;
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: pengguna biasa dapat update'; end if;
  delete from public.posts where id = current_setting('test.post_id')::uuid;
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: pengguna biasa dapat delete'; end if;
end $$;

select set_config('request.jwt.claims', json_build_object('sub', current_setting('test.admin_id'), 'role', 'authenticated')::text, true);
update public.posts set status = 'published', published_at = now() where id = current_setting('test.post_id')::uuid;
reset role;
set local role anon;
do $$ begin
  if not exists (select 1 from public.posts where id = current_setting('test.post_id')::uuid) then
    raise exception 'FAIL: konten terbit tidak dapat dibaca publik';
  end if;
end $$;
reset role;
delete from public.admin_users where user_id = current_setting('test.admin_id')::uuid;
set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub', current_setting('test.admin_id'), 'role', 'authenticated')::text, true);
do $$ declare affected integer; begin
  delete from public.posts where id = current_setting('test.post_id')::uuid;
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'FAIL: mantan admin masih dapat delete'; end if;
end $$;
reset role;
insert into public.admin_users (user_id) values (current_setting('test.admin_id')::uuid);
set local role authenticated;
do $$ declare affected integer; begin
  delete from public.posts where id = current_setting('test.post_id')::uuid;
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'FAIL: admin tidak dapat delete'; end if;
end $$;
reset role;
rollback;
