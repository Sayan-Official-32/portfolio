-- Create skills table
drop table if exists public.skills;

create table public.skills (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  icon_url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.skills enable row level security;

-- Policies for skills table
create policy "Public skills are viewable by everyone." on public.skills for select using ( true );
create policy "Authenticated users can insert skills." on public.skills for insert with check ( auth.role() = 'authenticated' );
create policy "Authenticated users can update skills." on public.skills for update using ( auth.role() = 'authenticated' );
create policy "Authenticated users can delete skills." on public.skills for delete using ( auth.role() = 'authenticated' );

-- Create bucket for skill icons
insert into storage.buckets (id, name, public) 
values ('skill_icons', 'skill_icons', true)
on conflict (id) do nothing;

-- Policies for skill_icons bucket
drop policy if exists "Public access to skill icons" on storage.objects;
create policy "Public access to skill icons" on storage.objects for select using ( bucket_id = 'skill_icons' );

drop policy if exists "Auth users can upload skill icons" on storage.objects;
create policy "Auth users can upload skill icons" on storage.objects for insert with check ( bucket_id = 'skill_icons' and auth.role() = 'authenticated' );

drop policy if exists "Auth users can update skill icons" on storage.objects;
create policy "Auth users can update skill icons" on storage.objects for update using ( bucket_id = 'skill_icons' and auth.role() = 'authenticated' );

drop policy if exists "Auth users can delete skill icons" on storage.objects;
create policy "Auth users can delete skill icons" on storage.objects for delete using ( bucket_id = 'skill_icons' and auth.role() = 'authenticated' );
