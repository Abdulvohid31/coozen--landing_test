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
- Decorative backdrops and tiles (`bg-dot-grid`, `bg-glow-primary`,
  `mask-fade-edges`, `tile-accent`, `tile-light`) are `@utility` definitions in `globals.css`, built
  from tokens — add new ones there, never as arbitrary values.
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
  - `LanguageSwitcher` — the one locale switch (swaps the URL locale
    segment via `i18n/navigation.ts`).
  - `StatusScreen` — the layout of the 404 and error screens.
  - `Reveal` and `Tilt` — the shared scroll entrance and pointer tilt.
- A `card/` component is presentational: props in, markup out — no global
  state, no data fetching, no copy beyond the strings it is given.
- Icons: `lucide-react` for UI icons; brand marks and illustrations from
  `public/` or `components/icons.tsx`.

## Motion (GSAP, three.js)

- GSAP (with ScrollTrigger) is the one animation library. Client code
  imports it from `@/lib/gsap`, which registers the plugins once — never
  from `gsap` directly. Motion code lives only in client leaves.
- three.js is the one 3D library. A scene is a plain module that a client
  leaf imports on demand, over a static image that stays as the fallback
  (`card/HeroPhone.tsx` + `card/hero-phone-scene.ts`). Scene colors are
  the tokens, read at runtime — never typed in.
- Animate `opacity`/`transform`; animate `height` only for disclosure
  content (accordions). No animation may shift layout.
- Entrance animations are shared, not re-declared per section: `Reveal`
  (`ui-costom/Reveal.tsx`) for content that scrolls into view — with
  `as="ul"` + `stagger` a card grid rises in card by card — and the
  `rise-in-sequence` utility for content visible on load.
- The other shared motion pieces: `Tilt` (`ui-costom/`) leans a card
  towards the pointer; `FloatingTiles` (`card/`) is the decorative
  icon-tile cluster of the inner-page heroes (`card/PageHero.tsx`) and
  Coozin Edu; `ProgressSteps` (`card/`) fills its track as the reader
  scrolls. Icon tiles use the `tile-accent`/`tile-light` utilities.
  `IconTile` (`ui-costom/`) is the tile of a card icon: the icon drifts on
  its own and spins once in 3D when the pointer enters the nearest
  `[data-icon-host]` card.
- CSS and GSAP never animate the same element's transform: give GSAP its
  own wrapper layer.
- **Respect `prefers-reduced-motion`**: GSAP code runs inside
  `gsap.matchMedia("(prefers-reduced-motion: no-preference)")` or checks
  the query first; CSS animations switch off under `reduce`; 3D scenes are
  not loaded at all.
- Clean up on unmount: `revert()` the GSAP context or `matchMedia`, and
  call the scene's `destroy()` so its GPU resources are released.

## Layout

- Mobile-first. Every section stays genuinely usable down to **375 px**
  width; nothing scrolls horizontally; nothing declares a `min-width`
  beyond its intrinsic content.
- Responsive differences are Tailwind breakpoints (`sm`/`md`/`lg`/`xl`),
  not `useIsMobile` branches — JavaScript viewport checks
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

- All UI copy through next-intl: **Russian default, then Uzbek (Latin
  script) and English**. Message files: `i18n/messages/ru.json`, `uz.json`
  and `en.json` — always the same key set. New keys are nested camelCase
  grouped by page/section (`download.title`, `system.notFound.title`).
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
- `html { scroll-behavior: smooth }` in `globals.css` still applies under
  `prefers-reduced-motion: reduce`; `Reveal`, `rise-in-sequence` and the
  3D hero already respect it.
