begin;
alter table public.posts
  add column version integer not null default 1 check (version > 0),
  add column updated_at timestamptz not null default now();

create function public.touch_post_version() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.touch_post_version() from public, anon, authenticated;
create trigger posts_version_before_update before update on public.posts
  for each row execute function public.touch_post_version();

-- Tidak memberikan hak menulis id, created_at, updated_at, atau version.
grant insert (locale, kind, slug, title, summary, body, status, published_at)
  on public.posts to authenticated;
grant update (locale, kind, slug, title, summary, body, status, published_at)
  on public.posts to authenticated;
grant delete on public.posts to authenticated;

create policy "admin_read_editorial_posts" on public.posts
  for select to authenticated using (
    kind in ('news', 'announcement')
    and coalesce((select auth.jwt()->>'is_anonymous'), 'false') <> 'true'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );
create policy "admin_insert_editorial_posts" on public.posts
  for insert to authenticated with check (
    kind in ('news', 'announcement')
    and coalesce((select auth.jwt()->>'is_anonymous'), 'false') <> 'true'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );
create policy "admin_update_editorial_posts" on public.posts
  for update to authenticated using (
    kind in ('news', 'announcement')
    and coalesce((select auth.jwt()->>'is_anonymous'), 'false') <> 'true'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  ) with check (
    kind in ('news', 'announcement')
    and coalesce((select auth.jwt()->>'is_anonymous'), 'false') <> 'true'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );
create policy "admin_delete_editorial_posts" on public.posts
  for delete to authenticated using (
    kind in ('news', 'announcement')
    and coalesce((select auth.jwt()->>'is_anonymous'), 'false') <> 'true'
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );
commit;
