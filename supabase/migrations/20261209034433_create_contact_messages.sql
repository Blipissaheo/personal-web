/*
# Create contact_messages table

1. New Tables
- `contact_messages`: messages submitted through the portfolio contact form.
  - `id` (uuid, primary key)
  - `name` (text, required, 1 to 100 characters)
  - `email` (text, required, 3 to 254 characters)
  - `message` (text, required, 10 to 2000 characters)
  - `created_at` (timestamptz, defaults to now)

2. Security
- Row level security is enabled.
- Visitors (anon role) may only insert new messages. They cannot read, edit, or delete anything.
- Only insert is granted, so stored messages are not visible through the public API.

3. Notes
- The site has no sign-in, so the anon role is the only role that submits the form.
- Length checks are repeated in the database so invalid rows cannot be stored even if the browser check is bypassed.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages" ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (
    char_length(name) BETWEEN 1 AND 100
    AND char_length(email) BETWEEN 3 AND 254
    AND char_length(message) BETWEEN 10 AND 2000
  );
