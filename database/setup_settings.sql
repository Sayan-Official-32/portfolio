-- Create a single-row site_settings table to store global config
create table if not exists public.site_settings (
  id int primary key default 1,
  resume_url text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint single_row check (id = 1)
);

-- Insert the default empty row if it doesn't exist
insert into public.site_settings (id, resume_url) 
values (1, null)
on conflict (id) do nothing;

alter table public.site_settings enable row level security;

-- Policies: public can read, only authenticated can update
create policy "Site settings are viewable by everyone." on public.site_settings for select using ( true );
create policy "Authenticated users can update settings." on public.site_settings for update using ( auth.role() = 'authenticated' );
create policy "Authenticated users can insert settings." on public.site_settings for insert with check ( auth.role() = 'authenticated' );

-- Create resume storage bucket
insert into storage.buckets (id, name, public) 
values ('resume', 'resume', true)
on conflict (id) do nothing;

-- Policies for resume bucket
drop policy if exists "Public access to resume" on storage.objects;
create policy "Public access to resume" on storage.objects for select using ( bucket_id = 'resume' );

drop policy if exists "Auth users can upload resume" on storage.objects;
create policy "Auth users can upload resume" on storage.objects for insert with check ( bucket_id = 'resume' and auth.role() = 'authenticated' );

drop policy if exists "Auth users can update resume" on storage.objects;
create policy "Auth users can update resume" on storage.objects for update using ( bucket_id = 'resume' and auth.role() = 'authenticated' );

drop policy if exists "Auth users can delete resume" on storage.objects;
create policy "Auth users can delete resume" on storage.objects for delete using ( bucket_id = 'resume' and auth.role() = 'authenticated' );
