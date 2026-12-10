# UI Design System

Sections, copy and imagery come from the approved design. This document
governs how they are _built_.

## Tokens

- **`app/globals.css` is the one token source** — shadcn CSS variables in
  `:root`, exposed to Tailwind v4 through `@theme inline` (`bg-primary`,
  `text-muted-foreground`, `rounded-lg`, `border-border`).
- **A raw hex color, one-off `px` font-size, or ad hoc
  spacing/radius/width in a component is always wrong** — Tailwind
  arbitrary values included (`text-[22px]`, `bg-[#F6F8FA]`,
  `max-w-[1230px]`). If the design calls for something the tokens lack,
  propose a token (a CSS variable + its `@theme` entry) — don't hand-type
  the value.
- Brand: `--primary` is Coozin orange (`hsl(20, 96%, 56%)`);
  `--destructive` covers errors. Typography: Inter (`--font-inter`) for
  text, Days One (`--font-days-one`) for display headings — both loaded
  through `next/font` in `app/layout.tsx`.
- Light theme only. A `.dark` token set exists (shadcn default) but dark
  mode is not shipped — don't build against it, and don't break it with
  hardcoded colors.
- SVG artwork (logos, illustrations, `components/icons.tsx`) may carry its
  own fills; UI chrome (text, backgrounds, borders) may not.

## Components

- **shadcn/ui primitives** (`components/ui/`) are generated via the CLI and
  stay near-untouched — extend with `className`/`cva` variants, never by
  editing internals or forking a copy elsewhere. Add primitives when a
  section first needs them, not speculatively.
- **`components/ui-costom/`** holds the project's own primitives, under
  the same token and a11y rules:
  - `Container` — the one page-width wrapper; every section uses it.
  - `LanguageSwitcher` — the one locale switch (cookie +
    `router.refresh()`).
- A `card/` component is presentational: props in, markup out — no global
  state, no data fetching, no copy beyond the strings it is given.
- Icons: `lucide-react` for UI icons; brand marks and illustrations from
  `public/` or `components/icons.tsx`.

## Motion (framer-motion)

- framer-motion is the one animation library, and motion code lives only
  in client leaves.
- Animate `opacity`/`transform`; animate `height` only for disclosure
  content (accordions). No animation may shift layout.
- Entrance animations share one variant set instead of re-declaring
  `initial`/`whileInView`/`transition` in every section.
- **Respect `prefers-reduced-motion`**: wrap the client tree once in
  `<MotionConfig reducedMotion="user">`, or call `useReducedMotion()` in a
  leaf.

## Layout

- Mobile-first. Every section stays genuinely usable down to **375 px**
  width; nothing scrolls horizontally; nothing declares a `min-width`
  beyond its intrinsic content.
- Responsive differences are Tailwind breakpoints (`sm`/`md`/`lg`/`xl`),
  not `useIsMobile`/`useWindowSize` branches — JavaScript viewport checks
  render differently on the server and flash on hydration.
- The navbar and footer (`components/shared/`) frame the page; in-page
  links target section anchors and rely on `scroll-smooth` on `<html>`.

## Interaction rules

- **Exactly one `primary`-variant CTA per section** — everything else is
  `secondary`/`outline`/`ghost`/`link`.
- Clickable means `<button>` (actions) or `<Link>`/`<a>` (navigation) —
  never a `div`/`p`/`span` with `onClick`.
- Status and selection are **color + text/icon together**, never color
  alone (active tab, selected audience).
- Feedback: form submissions toast on success and on error through the
  one sonner `<Toaster/>`; routine errors never open blocking modals.
- A submit button shows a disabled + busy state while pending.

## Language

- All UI copy through next-intl: **English default, Russian second**.
  Message files: `i18n/messages/en.json` and `ru.json` — always the same
  key set.
- Marketing figures (`20 000+`) are copy: they live in the message values,
  written per locale, never typed into components.
- The brand is always **Coozin**, in Latin script, in every locale.
- Language names in the switcher are shown in their own language
  ("English", "Русский") — the one intentional hardcoded string pair.

## Accessibility (WCAG 2.1 AA — hard requirements)

- Landmarks: `<header>`/`<nav>` (navbar), `<main>` (sections), `<footer>`.
  One `h1` per page; headings never skip levels.
- Every interactive control has an accessible name; icon-only controls
  always carry `aria-label` (a tooltip supplements, never substitutes).
- Images: meaningful `alt` through i18n; decorative images `alt=""`.
- Overlays (dropdowns, the mobile menu) trap focus, return it to their
  trigger and close on Escape — use the Radix/shadcn primitive rather than
  rebuilding the interaction.
- Form labels programmatically associated; invalid fields set
  `aria-invalid` + `aria-describedby` (shadcn `form.tsx` wires this).
- Focus-visible uses the `ring` token on every focusable element.
- Text contrast ≥ 4.5:1 (≥ 3:1 for large text) against its background.
- Respect `prefers-reduced-motion`; minimum 40×40 px touch targets.

## Known deviations (flagged, not blessed)

- Arbitrary values are everywhere in `components/` — hex colors
  (`text-[#344054]`, `bg-[#F6F8FA]`), palette colors instead of tokens
  (`text-red-700` for form errors) and px sizes (`text-[22px]`,
  `p-[24px]`, `max-w-[1230px]` in `Container`). `shared/footer.tsx` and
  `sections/heroSection.tsx` are the heaviest. New code must not copy
  them; migrate the values you touch.
- `--font-sans` in `@theme` points at `--font-geist-sans`, which is never
  loaded — the app's fonts are `--font-inter` and `--font-days-one`.
- White text on `--primary` measures about 2.8:1 — below AA for button
  labels. Fixing it is a brand decision (a darker orange or dark text):
  escalate, don't patch it ad hoc.
- `next-themes` is installed and `components/ui/sonner.tsx` calls
  `useTheme()`, but no `ThemeProvider` is mounted.
- No `MotionConfig`/`useReducedMotion` anywhere — reduced motion is not
  respected yet.
- `components/ui-costom/button.tsx` and `dropdown-menu.tsx` are unused
  duplicates of the `components/ui/` primitives.
