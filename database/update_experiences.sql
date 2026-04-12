-- COMPLETE SUPABASE SETUP SCRIPT

-- 1. Create the experiences table (if it doesn't exist)
create table if not exists public.experiences (
  id uuid default gen_random_uuid() primary key,
  company text not null,
  role text not null,
  period text not null,
  description text not null,
  logo text,
  certificate_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. If the table already existed but was missing certificate_url, add it
alter table public.experiences add column if not exists certificate_url text;

-- 3. Turn on Row Level Security
alter table public.experiences enable row level security;

-- 4. Create policies for access to experiences table
drop policy if exists "Public experiences are viewable by everyone." on public.experiences;
create policy "Public experiences are viewable by everyone." on public.experiences for select using ( true );

drop policy if exists "Authenticated users can insert experiences." on public.experiences;
create policy "Authenticated users can insert experiences." on public.experiences for insert with check ( auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can update experiences." on public.experiences;
create policy "Authenticated users can update experiences." on public.experiences for update using ( auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can delete experiences." on public.experiences;
create policy "Authenticated users can delete experiences." on public.experiences for delete using ( auth.role() = 'authenticated' );

-- 5. Create storage buckets
insert into storage.buckets (id, name, public) values ('logos', 'logos', true) on conflict do nothing;
insert into storage.buckets (id, name, public) values ('certificates', 'certificates', true) on conflict do nothing;

-- 6. Storage policies for the logos bucket
drop policy if exists "Public logos are viewable by everyone." on storage.objects;
create policy "Public logos are viewable by everyone." on storage.objects for select using ( bucket_id = 'logos' );

drop policy if exists "Authenticated users can upload logos." on storage.objects;
create policy "Authenticated users can upload logos." on storage.objects for insert with check ( bucket_id = 'logos' and auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can update logos." on storage.objects;
create policy "Authenticated users can update logos." on storage.objects for update using ( bucket_id = 'logos' and auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can delete logos." on storage.objects;
create policy "Authenticated users can delete logos." on storage.objects for delete using ( bucket_id = 'logos' and auth.role() = 'authenticated' );

-- 7. Storage policies for the certificates bucket
drop policy if exists "Public certificates are viewable by everyone." on storage.objects;
create policy "Public certificates are viewable by everyone." on storage.objects for select using ( bucket_id = 'certificates' );

drop policy if exists "Authenticated users can upload certificates." on storage.objects;
create policy "Authenticated users can upload certificates." on storage.objects for insert with check ( bucket_id = 'certificates' and auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can update certificates." on storage.objects;
create policy "Authenticated users can update certificates." on storage.objects for update using ( bucket_id = 'certificates' and auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can delete certificates." on storage.objects;
create policy "Authenticated users can delete certificates." on storage.objects for delete using ( bucket_id = 'certificates' and auth.role() = 'authenticated' );
