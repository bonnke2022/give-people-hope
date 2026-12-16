-- Run this in Supabase SQL editor after schema.sql.
-- Adds ownership to applications and row-level access for signed-in organisers.

alter table public.applications
  add column if not exists user_id uuid references auth.users(id) on delete set null;

create index if not exists applications_user_id_created_at_idx
  on public.applications (user_id, created_at desc);

alter table public.applications enable row level security;

-- Signed-in organisers can see only their own applications.
drop policy if exists "Users read own applications" on public.applications;
create policy "Users read own applications"
  on public.applications
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Direct inserts are allowed only when the row belongs to the signed-in user.
-- The app's API actually inserts with the server secret key, which bypasses RLS.
drop policy if exists "Users insert own applications" on public.applications;
create policy "Users insert own applications"
  on public.applications
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- No update/delete policies for users: status changes go through the admin API.
