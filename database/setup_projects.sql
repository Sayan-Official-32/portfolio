-- Create projects table
create table if not exists public.projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  short_description text not null,
  detailed_description text,
  tech_stack text[],
  project_image text,
  github_link text,
  live_demo_link text,
  category text,
  created_date text,
  featured boolean default false,
  problem_statement text,
  solution_approach text,
  key_features text[],
  challenges_faced text,
  results_metrics text,
  screenshots_gallery text[],
  video_demo_link text,
  status text default 'Completed',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.projects enable row level security;

drop policy if exists "Public projects are viewable by everyone." on public.projects;
create policy "Public projects are viewable by everyone." on public.projects for select using ( true );

drop policy if exists "Authenticated users can insert projects." on public.projects;
create policy "Authenticated users can insert projects." on public.projects for insert with check ( auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can update projects." on public.projects;
create policy "Authenticated users can update projects." on public.projects for update using ( auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can delete projects." on public.projects;
create policy "Authenticated users can delete projects." on public.projects for delete using ( auth.role() = 'authenticated' );

-- Create bucket for project assets
insert into storage.buckets (id, name, public) values ('project_assets', 'project_assets', true) on conflict do nothing;

drop policy if exists "Public project_assets are viewable by everyone." on storage.objects;
create policy "Public project_assets are viewable by everyone." on storage.objects for select using ( bucket_id = 'project_assets' );

drop policy if exists "Authenticated users can upload project_assets." on storage.objects;
create policy "Authenticated users can upload project_assets." on storage.objects for insert with check ( bucket_id = 'project_assets' and auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can update project_assets." on storage.objects;
create policy "Authenticated users can update project_assets." on storage.objects for update using ( bucket_id = 'project_assets' and auth.role() = 'authenticated' );

drop policy if exists "Authenticated users can delete project_assets." on storage.objects;
create policy "Authenticated users can delete project_assets." on storage.objects for delete using ( bucket_id = 'project_assets' and auth.role() = 'authenticated' );
