-- Run once in Supabase: SQL Editor > New query > paste > Run
create table if not exists school_data (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table school_data enable row level security;
create policy "own rows" on school_data for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists subscriptions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  plan text not null check (plan in ('6m','12m')),
  reference text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
alter table subscriptions enable row level security;
create policy "read own subscription" on subscriptions for select using (auth.uid() = user_id);
-- No insert policy on purpose: only the server (service role key) can activate a plan.
