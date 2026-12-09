/*
# Tighten table grants for the admin CMS

1. Why
- The admin CMS tables were granted broad INSERT/UPDATE/DELETE rights to `anon`
  and `authenticated`. Row level security blocks those writes today, but the
  grants should match what the app actually does, so the exposure is minimal.

2. Changes (privileges only — no data is modified)
- `admin_users`: signed-in users keep SELECT (needed to check "am I an admin?").
  All other verbs revoked from both `anon` and `authenticated`. Membership is
  managed manually in the Supabase dashboard.
- `contact_messages`: keep anonymous INSERT only (the public contact form).
  Everything else revoked — messages are read by nobody through the Data API.
- `content_drafts`: signed-in admins keep full CRUD (the draft editor).
  All rights revoked from `anon`.
- `site_content`: anonymous users keep SELECT (the live website reads the
  published content). Signed-in admins keep full CRUD for publishing.
- Drop the leftover `public.is_admin()` helper. The active helper lives in the
  `private` schema and is not callable by clients.
*/

REVOKE INSERT, UPDATE, DELETE ON admin_users FROM anon, authenticated;

REVOKE SELECT, UPDATE, DELETE ON contact_messages FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON contact_messages FROM authenticated;

REVOKE SELECT, INSERT, UPDATE, DELETE ON content_drafts FROM anon;

REVOKE INSERT, UPDATE, DELETE ON site_content FROM anon;

DROP FUNCTION IF EXISTS public.is_admin();
