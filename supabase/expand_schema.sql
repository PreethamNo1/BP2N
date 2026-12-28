-- Expand public.destinations to support full coastal place details (Kadalu #4)
-- Safe to re-run (uses IF NOT EXISTS).
-- Run this BEFORE supabase/batch1_udupi.sql or an updated supabase/seed.sql.

alter table public.destinations
  add column if not exists kannada_name text,
  add column if not exists distance_from_centre text,
  add column if not exists timings text,
  add column if not exists entry_fee text,
  add column if not exists safety_notes text,
  add column if not exists nearby_places text[] not null default '{}'::text[];
