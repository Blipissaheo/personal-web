/*
# Create the private admin content system

1. New Tables
- `admin_users`: the small allowlist of authenticated Supabase users who may use the private dashboard.
  - `id`: the authenticated user's UUID and primary key.
  - `created_at`: when dashboard access was granted.
- `content_drafts`: one private JSON document containing editable website content before it is published.
  - `slug`: stable document name, currently `portfolio`.
  - `content`: draft headings, paragraphs, lists, links, SEO fields, and media references.
  - `updated_at`: last draft save time.
- `site_content`: one public JSON document containing the currently published website content.
  - `slug`: stable document name, currently `portfolio`.
  - `published_content`: the content visible on the public website.
  - `published_at`: last publish time.

2. Security
- Row level security is enabled on every new table.
- Only authenticated users listed in `admin_users` can read or change drafts or publish content.
- Public visitors can read only the published content document.
- Admin membership cannot be created or changed through the browser data API.
- A server-owned `is_admin()` function is used by policies and cannot be called by anonymous visitors.

3. Media
- Creates the public-read `site-media` bucket for published portfolio media.
- Browser uploads, replacements, and deletions are restricted to admins.
- The bucket limits uploads to approved image/video formats and 50 MB per file.

4. Important Notes
- The first admin account must be created in Supabase Authentication and then added to `admin_users` by the project owner. No password or user account is seeded in this migration.
- Published media is intentionally publicly readable because the portfolio website must display it; write access remains admin-only.
- The JSON documents keep drafts separate from public content so unpublished edits are never exposed to visitors.
*/

CREATE TABLE IF NOT EXISTS public.admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.admin_users TO authenticated;

DROP POLICY IF EXISTS "Admins can view own membership" ON public.admin_users;
CREATE POLICY "Admins can view own membership"
  ON public.admin_users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE id = auth.uid()
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

CREATE TABLE IF NOT EXISTS public.content_drafts (
  slug text PRIMARY KEY CHECK (slug = 'portfolio'),
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.content_drafts ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.content_drafts TO authenticated;

DROP POLICY IF EXISTS "Admins can view content drafts" ON public.content_drafts;
CREATE POLICY "Admins can view content drafts"
  ON public.content_drafts FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can create content drafts" ON public.content_drafts;
CREATE POLICY "Admins can create content drafts"
  ON public.content_drafts FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update content drafts" ON public.content_drafts;
CREATE POLICY "Admins can update content drafts"
  ON public.content_drafts FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete content drafts" ON public.content_drafts;
CREATE POLICY "Admins can delete content drafts"
  ON public.content_drafts FOR DELETE
  TO authenticated
  USING (public.is_admin());

CREATE TABLE IF NOT EXISTS public.site_content (
  slug text PRIMARY KEY CHECK (slug = 'portfolio'),
  published_content jsonb NOT NULL DEFAULT '{}'::jsonb,
  published_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.site_content TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_content TO authenticated;

DROP POLICY IF EXISTS "Anyone can view published content" ON public.site_content;
CREATE POLICY "Anyone can view published content"
  ON public.site_content FOR SELECT
  TO anon
  USING (true);

DROP POLICY IF EXISTS "Authenticated users can view published content" ON public.site_content;
CREATE POLICY "Authenticated users can view published content"
  ON public.site_content FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can create published content" ON public.site_content;
CREATE POLICY "Admins can create published content"
  ON public.site_content FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update published content" ON public.site_content;
CREATE POLICY "Admins can update published content"
  ON public.site_content FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete published content" ON public.site_content;
CREATE POLICY "Admins can delete published content"
  ON public.site_content FOR DELETE
  TO authenticated
  USING (public.is_admin());

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'site-media',
  'site-media',
  true,
  52428800,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm']::text[]
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Anyone can view published site media" ON storage.objects;
CREATE POLICY "Anyone can view published site media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'site-media');

DROP POLICY IF EXISTS "Admins can upload site media" ON storage.objects;
CREATE POLICY "Admins can upload site media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'site-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can replace site media" ON storage.objects;
CREATE POLICY "Admins can replace site media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'site-media' AND public.is_admin())
  WITH CHECK (bucket_id = 'site-media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete site media" ON storage.objects;
CREATE POLICY "Admins can delete site media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'site-media' AND public.is_admin());
