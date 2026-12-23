-- Jalankan sebagai pemilik database pengembangan setelah migrasi admin.
-- Membuat akun fixture sementara; seluruh perubahan di-rollback.
begin;
select set_config('test.admin_id', gen_random_uuid()::text, true);
select set_config('test.other_id', gen_random_uuid()::text, true);
insert into auth.users (id, email) values
  (current_setting('test.admin_id')::uuid, current_setting('test.admin_id') || '@example.invalid'),
  (current_setting('test.other_id')::uuid, current_setting('test.other_id') || '@example.invalid');
insert into public.admin_users (user_id) values (current_setting('test.admin_id')::uuid);

set local role authenticated;
select set_config('request.jwt.claims', json_build_object('sub', current_setting('test.admin_id'), 'role', 'authenticated')::text, true);
do $$ begin
  if (select count(*) from public.admin_users) <> 1 then
    raise exception 'FAIL: admin tidak dapat membaca keanggotaannya';
  end if;
  if has_table_privilege(current_user, 'public.admin_users', 'INSERT')
    or has_table_privilege(current_user, 'public.admin_users', 'UPDATE')
    or has_table_privilege(current_user, 'public.admin_users', 'DELETE')
    or has_table_privilege(current_user, 'public.admin_users', 'TRUNCATE') then
    raise exception 'FAIL: pengguna dapat mengubah keanggotaan admin';
  end if;
end $$;
select set_config('request.jwt.claims', json_build_object('sub', current_setting('test.other_id'), 'role', 'authenticated')::text, true);
do $$ begin
  if exists (select 1 from public.admin_users) then
    raise exception 'FAIL: pengguna biasa melihat daftar admin';
  end if;
end $$;
reset role;
set local role anon;
do $$ begin
  if has_table_privilege(current_user, 'public.admin_users', 'SELECT')
    or has_table_privilege(current_user, 'public.admin_users', 'INSERT') then
    raise exception 'FAIL: anon mempunyai akses ke tabel admin';
  end if;
end $$;
reset role;
rollback;
