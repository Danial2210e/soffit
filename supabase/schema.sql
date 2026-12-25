-- Run in the Supabase SQL editor, then set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null, email text not null, phone text, interest text not null,
  message text not null, property text, source text not null
);
-- No policies on purpose: only the server, using the service role key, can read or write.
alter table public.inquiries enable row level security;

create table if not exists public.properties (
  slug text primary key, name text not null, city text not null, district text not null, country text not null,
  type text not null, tenure text not null check (tenure in ('buy','rent')), price numeric not null,
  beds int not null, baths int not null, area int not null, plot int, year int not null,
  facing text not null, evening numeric not null, sunset text not null, lat double precision not null, lng double precision not null,
  images text[] not null, plan text not null, summary text not null, description text[] not null, amenities text[] not null,
  featured boolean not null default false, listed date not null default current_date
);
alter table public.properties enable row level security;
create policy "Listings are public" on public.properties for select using (true);
