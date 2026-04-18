-- ============================================================
-- LIBRARY FEATURE SETUP
-- Run this file in your Supabase SQL Editor
-- ============================================================

-- 1. Add library credentials to existing site_settings table
alter table public.site_settings
  add column if not exists library_username text,
  add column if not exists library_password text;

-- ============================================================
-- 2. Library Folders Table (supports unlimited nesting via self-ref FK)
-- ============================================================
create table if not exists public.library_folders (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  parent_folder_id uuid references public.library_folders(id) on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.library_folders enable row level security;

drop policy if exists "Library folders viewable by everyone." on public.library_folders;
create policy "Library folders viewable by everyone." on public.library_folders
  for select using ( true );

drop policy if exists "Auth users can insert library folders." on public.library_folders;
create policy "Auth users can insert library folders." on public.library_folders
  for insert with check ( auth.role() = 'authenticated' );

drop policy if exists "Auth users can update library folders." on public.library_folders;
create policy "Auth users can update library folders." on public.library_folders
  for update using ( auth.role() = 'authenticated' );

drop policy if exists "Auth users can delete library folders." on public.library_folders;
create policy "Auth users can delete library folders." on public.library_folders
  for delete using ( auth.role() = 'authenticated' );

-- ============================================================
-- 3. Library Books Table
-- ============================================================
create table if not exists public.library_books (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  author text,
  description text,
  folder_id uuid references public.library_folders(id) on delete set null,
  pdf_url text,
  cover_url text,
  tags text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.library_books enable row level security;

drop policy if exists "Library books viewable by everyone." on public.library_books;
create policy "Library books viewable by everyone." on public.library_books
  for select using ( true );

drop policy if exists "Auth users can insert library books." on public.library_books;
create policy "Auth users can insert library books." on public.library_books
  for insert with check ( auth.role() = 'authenticated' );

drop policy if exists "Auth users can update library books." on public.library_books;
create policy "Auth users can update library books." on public.library_books
  for update using ( auth.role() = 'authenticated' );

drop policy if exists "Auth users can delete library books." on public.library_books;
create policy "Auth users can delete library books." on public.library_books
  for delete using ( auth.role() = 'authenticated' );

-- ============================================================
-- 4. Supabase Storage Bucket for Library PDFs & Covers
-- ============================================================
insert into storage.buckets (id, name, public)
  values ('library_books', 'library_books', true)
  on conflict (id) do nothing;

drop policy if exists "Public access to library_books bucket" on storage.objects;
create policy "Public access to library_books bucket" on storage.objects
  for select using ( bucket_id = 'library_books' );

drop policy if exists "Auth users can upload to library_books" on storage.objects;
create policy "Auth users can upload to library_books" on storage.objects
  for insert with check ( bucket_id = 'library_books' and auth.role() = 'authenticated' );

drop policy if exists "Auth users can update library_books objects" on storage.objects;
create policy "Auth users can update library_books objects" on storage.objects
  for update using ( bucket_id = 'library_books' and auth.role() = 'authenticated' );

drop policy if exists "Auth users can delete library_books objects" on storage.objects;
create policy "Auth users can delete library_books objects" on storage.objects
  for delete using ( bucket_id = 'library_books' and auth.role() = 'authenticated' );
