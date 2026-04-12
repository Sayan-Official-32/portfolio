-- Run this entire script in your Supabase SQL Editor

-- 1. Create the experiences table
create table public.experiences (
  id uuid default gen_random_uuid() primary key,
  company text not null,
  role text not null,
  period text not null,
  description text not null,
  logo text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Turn on Row Level Security
alter table public.experiences enable row level security;

-- 3. Create policies for access
-- Allow anyone to read the experiences (for the frontend portfolio)
create policy "Public experiences are viewable by everyone." on public.experiences for select using ( true );

-- Restrict everything else to authenticated users only (admin panel)
create policy "Authenticated users can insert experiences." on public.experiences for insert with check ( auth.role() = 'authenticated' );
create policy "Authenticated users can update experiences." on public.experiences for update using ( auth.role() = 'authenticated' );
create policy "Authenticated users can delete experiences." on public.experiences for delete using ( auth.role() = 'authenticated' );

-- 4. Create storage bucket for logos
insert into storage.buckets (id, name, public) values ('logos', 'logos', true);

-- 5. Storage policies for the logos bucket
-- Allow public access to view/download logos
create policy "Public logos are viewable by everyone." on storage.objects for select using ( bucket_id = 'logos' );

-- Restrict uploads/deletions to authenticated users
create policy "Authenticated users can upload logos." on storage.objects for insert with check ( bucket_id = 'logos' and auth.role() = 'authenticated' );
create policy "Authenticated users can update logos." on storage.objects for update using ( bucket_id = 'logos' and auth.role() = 'authenticated' );
create policy "Authenticated users can delete logos." on storage.objects for delete using ( bucket_id = 'logos' and auth.role() = 'authenticated' );
