# Section Standard

The anatomy and definition-of-done for every landing section. One section
= one block of the page = one component in `components/sections/`,
composed by a `page.tsx` under `app/[locale]/`.

## Anatomy

```text
components/sections/FaqSection.tsx   # server component: landmark, heading, layout, copy
components/card/FaqCard.tsx          # presentational piece — client only if interactive
i18n/messages/en.json                # "faq": { "title": …, "items": { … } }
i18n/messages/ru.json                # the same keys, Russian values
public/faq/…                         # section assets, if any
```

A small section may need nothing beyond its own file and its message
keys — never create empty folders.

## The section pattern

- **Root element**: `<section id="<anchor>" aria-labelledby="<anchor>-title">`
  inside the shared `Container` — never a section-specific max-width.
- **Headings**: the hero owns the page's only `h1`; every other section
  title is an `h2` with `id="<anchor>-title"`; card titles are `h3`.
- **Server by default.** The section renders structure and copy on the
  server. Interactivity (tabs, accordions, menus) and animation live in
  small `"use client"` leaves that receive server-rendered children or
  props.
- **Repeated content is data.** Cards, FAQ items, stats and links are a
  module-level `as const` list of i18n keys + asset paths, mapped once —
  never copy-pasted JSX blocks, never hardcoded copy.
- **Disclosure and selection widgets** (FAQ accordion, audience tabs) use
  real `<button>`s with `aria-expanded`/`aria-controls` (or a `tablist`
  with `aria-selected`) — or a Radix primitive — never a clickable `div`.
- **Anchors**: section ids are the navbar's link targets — kebab-case and
  stable; renaming one updates the navbar in the same change.
- **Responsive**: mobile-first Tailwind breakpoints; layout differences
  are CSS (`md:`, `lg:`), not JavaScript viewport checks.
- **Motion**: entrance animations reuse the shared ones — `Reveal` below
  the fold (`stagger` for card grids), the `rise-in-sequence` utility
  above it — and respect
  `prefers-reduced-motion` (`UI-Design-System.md` → Motion).

## Build order within a section

1. **Copy first**: keys in `en.json` **and** `ru.json`. A translation is
   missing? Ask — don't guess.
2. Static, server-rendered markup using tokens only.
3. Client leaves for interaction and animation.
4. Images (`next/image`, dimensions, `alt`) and the navbar anchor.
5. Verify in the browser (definition of done below).

## Definition of done

- [ ] Matches the approved design at 375 / 768 / 1280 px; nothing scrolls
      horizontally.
- [ ] No hardcoded copy; en + ru keys complete and identical.
- [ ] Server Component unless it truly needs the client; `"use client"`
      only on leaves.
- [ ] Landmark, heading level, accessible names and keyboard operation
      correct; selection/status never shown by color alone.
- [ ] Images through `next/image` with dimensions (or `fill` + `sizes`);
      the hero image has `priority`; translated `alt`, or `alt=""` for
      decoration.
- [ ] Animation respects reduced motion; no layout shift on load.
- [ ] Every visual value comes from a token (`app/globals.css`).
- [ ] `pnpm lint` + `pnpm build` clean; no `any`, no dead code.

## Workflow rule (project charter)

**One section at a time.** Finish, verify, present — then WAIT for the
user's approval before starting the next. Approval is required between
sections, not within one. Never scaffold sections ahead.

## Known deviations (to fix, not to copy)

- All nine section files start with `"use client"`, so the whole page
  hydrates.
- There is no `h1`/`h2` hierarchy: the hero title and every section title
  are `h3`.
- `components/sections/faq.tsx` hardcodes its items in Russian, and
  `FaqCard` is a clickable `div` rather than a `<button>` with
  `aria-controls`.
- `sections/userMap.tsx` and `card/savePaymentCard.tsx` switch layout with
  `useIsMobile()` instead of breakpoints — the server render and the first
  client paint disagree.
- Each section re-declares its own `initial`/`whileInView`/`transition`
  objects instead of using a shared variant set.
