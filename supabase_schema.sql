-- Run this in the Supabase SQL Editor for project onescxwfoiqvvhehdmrt
-- Creates the sjt_sessions table alongside the existing sessions table

create table if not exists sjt_sessions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  theme text not null,
  question_type text not null,  -- 'RANKING' or 'MULTI_SELECT' or 'MIXED'
  mode text not null default 'study',  -- 'study' or 'timed'
  score int not null,
  total_questions int not null,
  duration_seconds int,
  completed_at timestamptz default now()
);

alter table sjt_sessions enable row level security;

create policy "Users see own sjt sessions"
  on sjt_sessions for select
  using (auth.uid() = user_id);

create policy "Users insert own sjt sessions"
  on sjt_sessions for insert
  with check (auth.uid() = user_id);

-- Admin read access for Irfan (run after replacing the UUID below with 252250ea-8c09-4353-b96a-7ae0a8567a20)
-- create policy "Admin reads all sjt sessions"
--   on sjt_sessions for select
--   using (auth.uid() = 'IRFAN_USER_ID_HERE'::uuid);
