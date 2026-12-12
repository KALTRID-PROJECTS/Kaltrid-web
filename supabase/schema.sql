-- Kaltrid Technologies — Supabase Schema
-- Run this SQL once in the Supabase SQL Editor (https://supabase.com/dashboard).
-- Images are stored in Cloudinary; store only Cloudinary public IDs in cover_image / gallery.

-- 1. Projects showcase (public read of published rows only)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  summary text not null,
  challenge text not null,
  solution text not null,
  features text[] not null default '{}',
  technologies text[] not null default '{}',
  cover_image text, -- Cloudinary public_id e.g. 'kaltrid/project-cover'
  gallery text[] not null default '{}', -- Array of Cloudinary public_ids
  category text,
  project_url text,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects
  for select
  to anon, authenticated
  using (published = true);

-- 2. Contact form enquiries (public insert only; no public read)
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business_name text not null,
  email text not null,
  phone text not null,
  requirement_type text not null,
  description text not null,
  budget_range text,
  preferred_contact text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;

drop policy if exists "Public can submit contact inquiries" on public.contact_inquiries;
create policy "Public can submit contact inquiries"
  on public.contact_inquiries
  for insert
  to anon, authenticated
  with check (true);
