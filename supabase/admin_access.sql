-- ============================================================
-- ADMIN READ ACCESS — run this AFTER schema.sql
-- This allows the app to read students & reports so the admin
-- dashboard can display them. The app's own password screen is
-- what gates a real human from reaching that screen — this policy
-- just allows the already-built admin UI to fetch the data.
-- ============================================================

create policy "anyone can read students" on students for select using (true);
create policy "anyone can read reports" on reports for select using (true);

-- Also allow the admin panel to make changes to the content tables.
-- (Until now, only "read" policies existed for these — admins need
-- to insert/update/delete too.)

create policy "anyone can manage executives" on executives for all using (true) with check (true);
create policy "anyone can manage events" on events for all using (true) with check (true);
create policy "anyone can manage courses" on courses for all using (true) with check (true);
create policy "anyone can manage library" on library_materials for all using (true) with check (true);

-- ============================================================
-- HONEST NOTE ON SECURITY
-- "using (true)" means the database itself does not check who is
-- asking — it trusts the app's password screen to be the gatekeeper.
-- This is acceptable for a student association portal but should
-- NOT be used for sensitive data (e.g. payments, medical info).
-- If you ever want to upgrade this to real per-user security,
-- come back and we'll set up Supabase Auth with proper roles.
-- ============================================================
