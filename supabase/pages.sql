create table pages (key text primary key, data jsonb not null);
alter table pages enable row level security;
create policy "public reads pages" on pages for select using (true);
create policy "admin writes pages" on pages for all using (is_admin()) with check (is_admin());
grant select on public.pages to anon, authenticated;
grant insert, update, delete on public.pages to authenticated;
