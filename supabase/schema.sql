-- GivePeopleHope starter schema
-- Run in Supabase SQL editor (or as a migration) before using the app backend.

create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','reviewing','approved','declined')),
  full_name text not null,
  email text not null,
  organisation text,
  country text not null,
  cause_title text not null,
  cause_summary text not null,
  target_amount_usd integer,
  website_or_social text,
  payout_notes text,
  consent boolean not null default false
);

alter table public.applications enable row level security;

-- No public policies: only service-role (server) should read/write for now.
-- Admin review will use SUPABASE_SERVICE_ROLE_KEY on the server.
