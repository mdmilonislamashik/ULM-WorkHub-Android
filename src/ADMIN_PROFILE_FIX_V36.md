# ULM WorkHub v36 — Admin/Profile Repair

## Fixes
- Repairs missing `profiles` columns such as `display_name`, `username`, `phone`, `city`, `bio`, `account_status` and income/profile fields.
- Creates missing WorkHub profile rows for existing Supabase Auth users.
- Adds an Auth-user trigger so future registrations receive a profile automatically.
- Restores the configured owner account `mdmilonislamashik@gmail.com` to `admin` + `active`.
- Keeps admin authorization server/RLS controlled; ordinary users cannot self-promote.
- Replaces the generic admin "Access denied" screen with a useful schema/auth diagnostic.

## Required Supabase step
Run this migration in the same Supabase project configured in `js/supabase-config.js`:

`supabase/migrations/20260812000013_workhub_admin_profile_repair.sql`

Then sign out and sign back in, and open `/admin/` again.
