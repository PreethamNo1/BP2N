-- Kadalu (Smart Local Tourism Business Portal)
-- Run this schema in the Supabase SQL Editor before running supabase/seed.sql

create extension if not exists "pgcrypto";

-- 1. PROFILES (extends auth.users with role & contact metadata)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'tourist' check (role in ('tourist', 'agency', 'homestay', 'guide', 'admin')),
  name text not null,
  email text not null,
  phone text,
  location text,
  created_at timestamptz not null default now()
);

-- 2. DESTINATIONS
create table if not exists public.destinations (
  id text primary key,
  name text not null,
  category text not null check (category in ('beach', 'temple', 'nature', 'heritage', 'hidden-gem')),
  tagline text not null,
  description text not null,
  district text not null,
  region text not null,
  state text not null default 'Karnataka',
  lat double precision not null,
  lng double precision not null,
  best_time text not null,
  how_to_reach jsonb not null,
  entry_and_timings text,
  is_hidden_gem boolean not null default false,
  image text,
  image_credit text,
  image_license text,
  images jsonb not null default '[]'::jsonb,
  sources text[] not null default '{}',
  last_verified text not null
);

-- 3. BUSINESSES
create table if not exists public.businesses (
  id text primary key,
  owner_id uuid references auth.users(id) on delete set null,
  type text not null check (type in ('agency', 'homestay', 'guide', 'cultural')),
  name text not null,
  location text not null,
  district text not null,
  region text not null,
  state text not null default 'Karnataka',
  price_from integer,
  verified boolean not null default false,
  image text,
  image_credit text,
  image_license text,
  images jsonb not null default '[]'::jsonb,
  description text not null,
  phone text,
  email text,
  website text,
  tags text[] not null default '{}',
  sources text[] not null default '{}',
  last_verified text not null,
  created_at timestamptz not null default now()
);

-- 4. PACKAGES
create table if not exists public.packages (
  id text primary key,
  business_id text not null references public.businesses(id) on delete cascade,
  title text not null,
  days integer not null default 1,
  price integer,
  price_note text,
  includes text[] not null default '{}',
  destinations text[] not null default '{}',
  sources text[] not null default '{}',
  last_verified text not null
);

-- 5. EVENTS
create table if not exists public.events (
  id text primary key,
  title text not null,
  recurrence text not null,
  date_note text not null,
  place text not null,
  district text not null,
  region text not null,
  state text not null default 'Karnataka',
  image text,
  image_credit text,
  image_license text,
  blurb text not null,
  sources text[] not null default '{}',
  last_verified text not null
);

-- 6. ENQUIRIES
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  business_id text not null references public.businesses(id) on delete cascade,
  tourist_id uuid not null references auth.users(id) on delete cascade,
  tourist_name text not null,
  contact text not null,
  date text not null,
  guests integer not null default 1 check (guests >= 1),
  message text not null default '',
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'declined')),
  created_at timestamptz not null default now()
);

-- 7. REVIEWS (one review per authenticated user per business)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  business_id text not null references public.businesses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  author text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);

-- Helper: check if current user is admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles where id = auth.uid() and role = 'admin'
  );
$$;

-- Trigger: auto-create profile row on auth.users signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text;
begin
  requested_role := coalesce(new.raw_user_meta_data->>'role', 'tourist');
  if requested_role not in ('tourist', 'agency', 'homestay', 'guide') then
    requested_role := 'tourist';
  end if;

  insert into public.profiles (id, role, name, email, phone, location)
  values (
    new.id,
    requested_role,
    coalesce(new.raw_user_meta_data->>'name', split_part(coalesce(new.email, 'User'), '@', 1)),
    coalesce(new.email, ''),
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'location'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.destinations enable row level security;
alter table public.businesses enable row level security;
alter table public.packages enable row level security;
alter table public.events enable row level security;
alter table public.enquiries enable row level security;
alter table public.reviews enable row level security;

-- PROFILES policies
create policy "Users can view own profile or admin all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Block signed-in non-admins from changing role while allowing SQL editor (auth.uid() is null) and admins.
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not public.is_admin() then
    raise exception 'Only administrators can change user roles.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_role on public.profiles;
create trigger trg_protect_profile_role
  before update on public.profiles
  for each row execute function public.protect_profile_role();

-- PUBLIC READ tables
create policy "Public read destinations"
  on public.destinations for select using (true);

create policy "Public read businesses"
  on public.businesses for select using (true);

create policy "Public read packages"
  on public.packages for select using (true);

create policy "Public read events"
  on public.events for select using (true);

create policy "Public read reviews"
  on public.reviews for select using (true);

-- BUSINESSES write policies
create policy "Providers can create own unverified business"
  on public.businesses for insert
  with check (
    auth.uid() = owner_id
    and verified = false
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('agency', 'homestay', 'guide')
    )
  );

create policy "Owners can update own business"
  on public.businesses for update
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create or replace function public.protect_business_verified()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.verified is distinct from old.verified and not public.is_admin() then
    new.verified := old.verified;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_business_verified on public.businesses;
create trigger trg_protect_business_verified
  before update on public.businesses
  for each row execute function public.protect_business_verified();

create policy "Admins can manage all businesses"
  on public.businesses for all
  using (public.is_admin())
  with check (public.is_admin());

-- ENQUIRIES policies (tourists see own; providers see own business; admin sees all)
create policy "Tourists can create own enquiries"
  on public.enquiries for insert
  with check (
    auth.uid() = tourist_id
    and status = 'pending'
  );

create policy "Tourists, business owners, and admins can read relevant enquiries"
  on public.enquiries for select
  using (
    auth.uid() = tourist_id
    or public.is_admin()
    or exists (
      select 1 from public.businesses b
      where b.id = business_id and b.owner_id = auth.uid()
    )
  );

create policy "Business owners and admins can update enquiry status"
  on public.enquiries for update
  using (
    public.is_admin()
    or exists (
      select 1 from public.businesses b
      where b.id = business_id and b.owner_id = auth.uid()
    )
  );

-- REVIEWS policies (login required; 1 review per user per business; owners cannot review own business)
create policy "Authenticated users can insert own review"
  on public.reviews for insert
  with check (
    auth.uid() = user_id
    and not exists (
      select 1 from public.businesses b
      where b.id = business_id and b.owner_id = auth.uid()
    )
  );

create policy "Users can update own review"
  on public.reviews for update
  using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and not exists (
      select 1 from public.businesses b
      where b.id = business_id and b.owner_id = auth.uid()
    )
  );

create policy "Users can delete own review"
  on public.reviews for delete
  using (auth.uid() = user_id or public.is_admin());
