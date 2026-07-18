-- Run this once in the Supabase SQL editor for your project.

-- 1. Table -------------------------------------------------------------
create table if not exists public.portfolios (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text not null,
  image_url   text,
  image_path  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists portfolios_created_at_idx
  on public.portfolios (created_at desc);

-- keep updated_at current on every row change
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_portfolios_updated_at on public.portfolios;
create trigger set_portfolios_updated_at
  before update on public.portfolios
  for each row execute function public.set_updated_at();

-- 2. Row Level Security --------------------------------------------------
alter table public.portfolios enable row level security;

-- Anyone (anon + authenticated) can read — this powers the public portfolio list.
create policy "Public can read portfolios"
  on public.portfolios for select
  using (true);

-- Only authenticated (logged-in admin) users can write.
create policy "Authenticated can insert portfolios"
  on public.portfolios for insert
  to authenticated
  with check (true);

create policy "Authenticated can update portfolios"
  on public.portfolios for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated can delete portfolios"
  on public.portfolios for delete
  to authenticated
  using (true);

-- 3. Storage bucket -------------------------------------------------------
-- Create the bucket via Dashboard > Storage > New bucket, name: portfolio-images,
-- mark it "Public", OR run:
insert into storage.buckets (id, name, public)
values ('portfolio-images', 'portfolio-images', true)
on conflict (id) do nothing;

-- Public read access to the images.
create policy "Public can read portfolio images"
  on storage.objects for select
  using (bucket_id = 'portfolio-images');

-- Only authenticated users can upload/replace/delete images.
create policy "Authenticated can upload portfolio images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-images');

create policy "Authenticated can update portfolio images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-images');

create policy "Authenticated can delete portfolio images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-images');

-- 4. Admin user -------------------------------------------------------------
-- Create the admin login from Dashboard > Authentication > Users > Add user
-- (email + password). There is no public sign-up flow in this app on purpose.
