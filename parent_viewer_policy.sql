-- One-time setup: run this once in the Supabase SQL Editor
-- (Project: onescxwfoiqvvhehdmrt -> SQL Editor -> New query -> paste -> Run)
--
-- Grants the dedicated "parent viewer" account (parents.view@aleeza-sjt.internal,
-- password Aleeza2004 -- created via the Auth admin API on 21 Aug 2026) read
-- access to ALL of Aleeza's SJT sessions, not just its own (it has none of its
-- own). This is the account progress.html now signs in as automatically when
-- you or your wife type the password -- you don't need to remember an email.

drop policy if exists "Parent viewer can read all sjt sessions" on sjt_sessions;

create policy "Parent viewer can read all sjt sessions"
  on sjt_sessions for select
  using (auth.uid() = '7e203fce-3ed8-4175-bd99-3aa99aea58d0'::uuid);
