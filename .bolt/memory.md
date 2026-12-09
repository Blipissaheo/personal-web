# Project memory

## Product intent & audience

- Web app (Vite + React/TypeScript) using Supabase as backend.
- Env vars are Vite-prefixed: `VITE_SUPABASE_ANON_KEY`, `VITE_SUPABASE_URL` — Supabase client must be initialized from these; env file exists at project root.
- Site includes a footer, admin panel (with editable site content/settings, e.g. labels), and an underwater/"surface" thematic concept.

## Brand personality & voice

- Playful, immersive, underwater/ocean-themed tone ("Return to the surface", bubbles, floating).
- Warm and fun rather than corporate; micro-interactions are part of the brand feel.

## Visual design & UX direction

- Buttons should be small, interactive, and fun rather than large static elements.
- Preferred pattern: floating action button (fixed corner placement, e.g. bottom-right) over footer-embedded controls for scroll-to-top actions.
- Interactions: bobbing/float animation, bubble burst on click, hover states (e.g. arrow drift, golden ring highlight).
- Accessibility: animations must respect `prefers-reduced-motion`.
- User dislikes large footer-based navigation controls.

## Decisions, constraints & rationale

- Removed the large "Return to the surface" orb from the footer; replaced with a small floating bottom-right button that appears only after scrolling down.
- Button uses its own fixed label — the admin-editable "back to top" label setting is no longer wired to it (user may want it reconnected).
- Type check and production build are expected to pass after changes; dependencies must be installed before type checking.

## Open questions & assumptions

- Should the floating button's label become admin-editable again via the content settings?
- Admin panel structure and editable settings list not yet fully mapped.