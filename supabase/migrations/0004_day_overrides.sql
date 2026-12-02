-- Per-date availability: replace a day's hours, close a single day, or block time ranges.
-- Run in the Supabase SQL editor.

-- One row = "on this date use these hours instead of the weekly schedule".
create table if not exists public.day_overrides (
  date date primary key,
  is_open boolean not null default true,    -- false = closed all day
  open_time time,
  close_time time,
  break_start time,
  break_end time,
  reason text,
  constraint day_overrides_hours check (not is_open or (open_time is not null and close_time is not null and close_time > open_time))
);

-- Time ranges that cannot be booked on one date (e.g. a 14:00-15:30 appointment elsewhere).
create table if not exists public.blocked_times (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  start_time time not null,
  end_time time not null,
  reason text,
  constraint blocked_times_range check (end_time > start_time)
);
create index if not exists blocked_times_date_idx on public.blocked_times (date);

-- Server-only, like bookings: RLS on, no policies.
alter table public.day_overrides enable row level security;
alter table public.blocked_times enable row level security;
