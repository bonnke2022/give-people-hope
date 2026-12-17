-- GivePeopleHope — fundraiser application v2 (data shape only)
--
-- STATUS: NOT RUN. Review before pasting into the Supabase SQL editor.
--
-- Purpose:
--   Extend the existing applications table for staged organiser applications,
--   admin review notes/checklists, status history, and asset metadata.
--
-- Safe by design:
--   - Additive only. No rows are deleted or rewritten.
--   - Old statuses remain valid so the current admin UI keeps working.
--   - No bank account numbers, sort codes, IBANs, card data, or ID numbers are stored.
--   - No storage bucket is created here; uploads come in a later step.
--
-- Prerequisite: schema.sql and auth.sql have already been run.

-- ---------------------------------------------------------------------------
-- 1. Core application columns
-- ---------------------------------------------------------------------------

alter table public.applications
  add column if not exists updated_at timestamptz not null default now(),
  add column if not exists status_changed_at timestamptz not null default now(),
  add column if not exists submitted_at timestamptz,
  add column if not exists reviewed_at timestamptz,
  add column if not exists published_at timestamptz,
  add column if not exists paused_at timestamptz,
  add column if not exists reviewed_by text,
  add column if not exists assigned_to text,
  add column if not exists decision_note text,
  add column if not exists reviewer_notes text,
  add column if not exists draft_data jsonb not null default '{}'::jsonb,
  add column if not exists form_version text not null default 'v1';

-- Organiser / relationship
alter table public.applications
  add column if not exists organiser_type text,
  add column if not exists display_name text,
  add column if not exists phone text,
  add column if not exists city text,
  add column if not exists relationship_to_beneficiary text;

-- Cause detail
alter table public.applications
  add column if not exists category text,
  add column if not exists full_story text,
  add column if not exists cause_location text,
  add column if not exists target_currency text default 'USD',
  add column if not exists deadline date,
  add column if not exists urgency_notes text,
  add column if not exists budget_breakdown text;

-- Proof and consent
alter table public.applications
  add column if not exists proof_summary text,
  add column if not exists proof_links jsonb not null default '[]'::jsonb,
  add column if not exists beneficiary_consent_confirmed boolean not null default false,
  add column if not exists image_rights_confirmed boolean not null default false,
  add column if not exists photo_consent_confirmed boolean not null default false,
  add column if not exists no_stock_images_confirmed boolean not null default false;

-- Payout intent only. Actual bank/KYC details stay with the payment provider.
alter table public.applications
  add column if not exists payout_recipient_name text,
  add column if not exists payout_owner_type text,
  add column if not exists payout_country text,
  add column if not exists payout_currency text,
  add column if not exists payout_method_intent text,
  add column if not exists agreements_confirmed boolean not null default false;

-- Admin checklist
alter table public.applications
  add column if not exists identity_checked boolean not null default false,
  add column if not exists relationship_checked boolean not null default false,
  add column if not exists cause_proof_checked boolean not null default false,
  add column if not exists amount_currency_checked boolean not null default false,
  add column if not exists image_rights_checked boolean not null default false,
  add column if not exists payout_owner_intent_checked boolean not null default false;

-- ---------------------------------------------------------------------------
-- 2. Status values
-- ---------------------------------------------------------------------------
-- Old values stay for compatibility with the current admin/status UI.
-- New values are added for the staged flow. A later code step can map old
-- rows (`new` / `reviewing`) into the new wording without losing data.

do $$
begin
  if exists (
    select 1
    from pg_constraint
    where conrelid = 'public.applications'::regclass
      and conname = 'applications_status_check'
  ) then
    alter table public.applications drop constraint applications_status_check;
  end if;
end $$;

alter table public.applications
  add constraint applications_status_check
  check (
    status in (
      'new',              -- legacy, still shown by current UI
      'reviewing',        -- legacy, still shown by current UI
      'draft',
      'submitted',
      'needs_info',
      'approved',
      'declined',
      'published',
      'paused'
    )
  );

-- ---------------------------------------------------------------------------
-- 3. Updated-at trigger
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists applications_set_updated_at on public.applications;
create trigger applications_set_updated_at
before update on public.applications
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 4. Asset metadata (actual upload/storage handled later)
-- ---------------------------------------------------------------------------

create table if not exists public.application_assets (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  application_id uuid not null references public.applications(id) on delete cascade,
  kind text not null check (kind in ('image', 'document')),
  storage_path text,
  file_name text,
  caption text,
  alt_text text,
  consent_confirmed boolean not null default false
);

create index if not exists application_assets_application_id_idx
  on public.application_assets (application_id, created_at desc);

alter table public.application_assets enable row level security;
-- No public policies yet. These are read/written by server code only.

-- ---------------------------------------------------------------------------
-- 5. Review event history
-- ---------------------------------------------------------------------------

create table if not exists public.application_review_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  application_id uuid not null references public.applications(id) on delete cascade,
  actor_user_id uuid references auth.users(id) on delete set null,
  actor_email text,
  from_status text,
  to_status text not null,
  note text
);

create index if not exists application_review_events_application_id_idx
  on public.application_review_events (application_id, created_at desc);

alter table public.application_review_events enable row level security;
-- No public policies yet. Internal review history is server/admin only.

-- ---------------------------------------------------------------------------
-- 6. Helpful indexes for staged saves and admin queues
-- ---------------------------------------------------------------------------

create index if not exists applications_status_updated_at_idx
  on public.applications (status, updated_at desc);

create index if not exists applications_submitted_at_idx
  on public.applications (submitted_at desc);

-- ---------------------------------------------------------------------------
-- Notes for later code steps
-- ---------------------------------------------------------------------------
-- Step 3 will save `draft_data` as the organiser moves through stages, then
-- normalise key fields on final submit.
-- Step 4 will show checklist fields, notes, and review events in admin.
-- Step 5 will add storage/upload rules and connect application_assets.
