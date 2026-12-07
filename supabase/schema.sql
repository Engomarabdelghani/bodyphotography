-- SQL schema for Body Photography admin dashboard
-- Run this in Supabase SQL Editor

create table if not exists public.site (
  id text primary key,
  images jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.galleries (
  id text primary key,
  title text not null,
  description text default '',
  category text default '',
  color text default '',
  thumbnail text default '',
  "order" integer default 0,
  media jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

alter table public.site enable row level security;
alter table public.galleries enable row level security;

create policy "site_read_all"
on public.site
for select
using (true);

create policy "site_write_auth_only"
on public.site
for all
using (auth.uid() is not null)
with check (auth.uid() is not null);

create policy "galleries_read_all"
on public.galleries
for select
using (true);

create policy "galleries_write_auth_only"
on public.galleries
for all
using (auth.uid() is not null)
with check (auth.uid() is not null);

-- Optional seed for the hero section, if you want the site to start with the same data
-- insert into public.site (id, images)
-- values ('hero', '[]'::jsonb)
-- on conflict (id) do nothing;

-- Homepage content (run once)
alter table public.site add column if not exists data jsonb default '{}'::jsonb;
