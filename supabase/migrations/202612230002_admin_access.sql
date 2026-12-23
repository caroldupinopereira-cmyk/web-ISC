-- Langkah pertama Minggu 3: daftar admin saja, belum memberi akses tulis konten.
begin;
create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;
revoke all on public.admin_users from public, anon, authenticated;
grant select on public.admin_users to authenticated;
create policy "read_own_admin_membership"
  on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()));
comment on table public.admin_users is
  'Keanggotaan admin ditetapkan pemilik database, bukan pengguna aplikasi.';
commit;
