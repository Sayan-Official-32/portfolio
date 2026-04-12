-- Create certifications table
drop table if exists public.certifications;

create table public.certifications (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  issuer text not null,
  issue_date date,
  description text not null,
  credential_url text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.certifications enable row level security;

-- Policies for certifications table
create policy "Public certifications are viewable by everyone." on public.certifications for select using ( true );
create policy "Authenticated users can insert certifications." on public.certifications for insert with check ( auth.role() = 'authenticated' );
create policy "Authenticated users can update certifications." on public.certifications for update using ( auth.role() = 'authenticated' );
create policy "Authenticated users can delete certifications." on public.certifications for delete using ( auth.role() = 'authenticated' );


-- Create bucket for certification images
insert into storage.buckets (id, name, public) 
values ('cert_assets', 'cert_assets', true)
on conflict (id) do nothing;

-- Policies for cert_assets bucket
drop policy if exists "Public access to cert assets" on storage.objects;
create policy "Public access to cert assets" on storage.objects for select using ( bucket_id = 'cert_assets' );

drop policy if exists "Auth users can upload cert assets" on storage.objects;
create policy "Auth users can upload cert assets" on storage.objects for insert with check ( bucket_id = 'cert_assets' and auth.role() = 'authenticated' );

drop policy if exists "Auth users can update cert assets" on storage.objects;
create policy "Auth users can update cert assets" on storage.objects for update using ( bucket_id = 'cert_assets' and auth.role() = 'authenticated' );

drop policy if exists "Auth users can delete cert assets" on storage.objects;
create policy "Auth users can delete cert assets" on storage.objects for delete using ( bucket_id = 'cert_assets' and auth.role() = 'authenticated' );
