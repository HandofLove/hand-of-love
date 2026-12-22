create table profiles (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'viewer'
);

create table initiatives (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  year text,
  area text,
  summary text,
  body jsonb,
  facts jsonb not null default '[]',
  cover_image text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table gallery_images (
  id uuid primary key default gen_random_uuid(),
  initiative_id uuid references initiatives on delete set null,
  url text not null,
  caption text,
  year text,
  ratio text not null default 'aspect-square',
  sort_order int not null default 0
);

create or replace function is_admin() returns boolean
language sql security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

alter table profiles enable row level security;
alter table initiatives enable row level security;
alter table gallery_images enable row level security;

create policy "own profile" on profiles for select using (id = auth.uid());

create policy "public reads published" on initiatives for select using (published or is_admin());
create policy "admin writes initiatives" on initiatives for all using (is_admin()) with check (is_admin());

create policy "public reads gallery" on gallery_images for select using (true);
create policy "admin writes gallery" on gallery_images for all using (is_admin()) with check (is_admin());

insert into storage.buckets (id, name, public) values ('gallery', 'gallery', true)
on conflict (id) do nothing;
create policy "public reads gallery files" on storage.objects for select using (bucket_id = 'gallery');
create policy "admin writes gallery files" on storage.objects for all
  using (bucket_id = 'gallery' and is_admin()) with check (bucket_id = 'gallery' and is_admin());
