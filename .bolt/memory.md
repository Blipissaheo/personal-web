# Project memory

## Product intent & audience

- Web app (Vite + React/TypeScript) using Supabase backend; personal-branding site (AI-powered personal branding, social media management, AI advertising, digital content creation) with underwater/"surface" thematic concept.
- Full admin CMS exists: hidden `#/admin` route (+ discreet gear icon in footer) with email/password sign-in; draft save vs. publish workflow; all site sections (header, hero, about, services, ad concept labels/videos, skill groups, FAQ, contact, footer) read published content from Supabase.
- Admin access is allowlist-gated via `admin_users` table; non-admin sign-ins get a clear message and are signed out. Membership checked at sign-in and on session restore.
- An admin account exists (sahernawaz09@gmail.com, generated password shared with user; user expected to change it in-dashboard).
- Env vars are Vite-prefixed: `VITE_SUPABASE_ANON_KEY`, `VITE_SUPABASE_URL`.

## Brand personality & voice

- Playful, immersive, underwater/ocean tone ("Return to the surface", bubbles, floating); warm and fun, not corporate.
- About copy rewritten: shorter, punchier, SEO/AI-search friendly with target keywords, no keyword stuffing.

## Visual design & UX direction

- Small, interactive, fun buttons over large static elements; floating corner action buttons preferred over footer-embedded controls.
- Footer "Back to the surface" is a circular Surface button with rising-bubbles animation back to top.
- Interactions: bobbing/float animation, bubble burst on click, hover states (arrow drift, golden ring highlight).
- Accessibility: animations must respect `prefers-reduced-motion`.
- User dislikes large footer-based navigation controls.

## Decisions, constraints & rationale

- No open signup by design; admin provisioning is manual (create auth user, add ID to `admin_users`). Admin helper functions live outside the public schema; contact-form and other RLS policies were tightened.
- Supabase migrations were found unapplied in a later session despite earlier claims — always verify the live database actually has the tables.
- Password change added in dashboard: verifies current password, signs out other sessions after change.
- Type check and production build expected to pass after changes; dependencies installed before type checking.
- Supabase functions live under `project/supabase/functions/` but the deploy tool expects them at project root — mirror the folder to root path before deploying.
- Contact-form email delivery switched from Resend to **Mailtrap** (user provided a Mailtrap snippet); edge function deployed reading token from secret `MAILTRAP_TOKEN`. Recipient: navydevsolutions@gmail.com. Messages always save to the database regardless of email delivery.
- Mailtrap limitation: `hello@demomailtrap.co` is the shared sandbox sender — only delivers to Mailtrap's sandbox inbox. Real delivery to Gmail requires verifying the user's own sending domain in Mailtrap, then updating the sender address in the function.

## Open questions & assumptions

- Has the user added the `MAILTRAP_TOKEN` secret yet? Not confirmed.
- Has the user verified a Mailtrap sending domain / chosen a sender address for real (non-sandbox) delivery?
- Should the floating "back to top" button's label become admin-editable via content settings (currently fixed label, disconnected from admin setting)?
- User should change the generated admin password; not yet confirmed done.