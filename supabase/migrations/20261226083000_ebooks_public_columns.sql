-- Visitors (anon) and signed-in buyers (authenticated) read the catalogue straight
-- from Supabase. Row level security already limits them to published books; this
-- also limits the columns, so the author's name and the private PDF and preview
-- storage paths can no longer be read through the public API key.
-- The server uses the service role, which is not affected.
revoke select on table public.ebooks from anon, authenticated;
grant select (
  id, title, slug, description, price, currency, cover_path, pages,
  category, tags, is_published, is_featured, created_at, updated_at
) on table public.ebooks to anon, authenticated;
