/*
# Harden admin authorization and contact submissions

1. Security Changes
- Moves the admin membership helper into a non-public `private` schema so it is not exposed as a browser-callable RPC.
- Keeps execution available only to signed-in requests that need to evaluate admin-only policies.
- Updates admin content and media policies to use the private helper.
- Replaces the contact form's unconditional insert check with the same length rules enforced by the table constraints.

2. Data Safety
- No rows or columns are removed.
- Existing contact form submissions remain available.
- Existing admin and storage policies are replaced in place with tighter equivalents.
*/

CREATE SCHEMA IF NOT EXISTS private;

CREATE OR REPLACE FUNCTION private.is_admin()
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

REVOKE EXECUTE ON FUNCTION private.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.is_admin() TO authenticated;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS "Admins can view content drafts" ON public.content_drafts;
CREATE POLICY "Admins can view content drafts"
  ON public.content_drafts FOR SELECT
  TO authenticated
  USING (private.is_admin());

DROP POLICY IF EXISTS "Admins can create content drafts" ON public.content_drafts;
CREATE POLICY "Admins can create content drafts"
  ON public.content_drafts FOR INSERT
  TO authenticated
  WITH CHECK (private.is_admin());

DROP POLICY IF EXISTS "Admins can update content drafts" ON public.content_drafts;
CREATE POLICY "Admins can update content drafts"
  ON public.content_drafts FOR UPDATE
  TO authenticated
  USING (private.is_admin())
  WITH CHECK (private.is_admin());

DROP POLICY IF EXISTS "Admins can delete content drafts" ON public.content_drafts;
CREATE POLICY "Admins can delete content drafts"
  ON public.content_drafts FOR DELETE
  TO authenticated
  USING (private.is_admin());

DROP POLICY IF EXISTS "Admins can create published content" ON public.site_content;
CREATE POLICY "Admins can create published content"
  ON public.site_content FOR INSERT
  TO authenticated
  WITH CHECK (private.is_admin());

DROP POLICY IF EXISTS "Admins can update published content" ON public.site_content;
CREATE POLICY "Admins can update published content"
  ON public.site_content FOR UPDATE
  TO authenticated
  USING (private.is_admin())
  WITH CHECK (private.is_admin());

DROP POLICY IF EXISTS "Admins can delete published content" ON public.site_content;
CREATE POLICY "Admins can delete published content"
  ON public.site_content FOR DELETE
  TO authenticated
  USING (private.is_admin());

DROP POLICY IF EXISTS "Admins can upload site media" ON storage.objects;
CREATE POLICY "Admins can upload site media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'site-media' AND private.is_admin());

DROP POLICY IF EXISTS "Admins can replace site media" ON storage.objects;
CREATE POLICY "Admins can replace site media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'site-media' AND private.is_admin())
  WITH CHECK (bucket_id = 'site-media' AND private.is_admin());

DROP POLICY IF EXISTS "Admins can delete site media" ON storage.objects;
CREATE POLICY "Admins can delete site media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'site-media' AND private.is_admin());

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON public.contact_messages;
CREATE POLICY "anon_insert_contact_messages" ON public.contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (
    char_length(name) BETWEEN 1 AND 100
    AND char_length(email) BETWEEN 3 AND 254
    AND char_length(message) BETWEEN 10 AND 2000
  );
