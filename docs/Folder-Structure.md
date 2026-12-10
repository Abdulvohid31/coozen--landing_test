# Folder Structure

The tree is fixed. No new top-level folder appears without updating this
document and getting explicit sign-off.

```text
coozin-landing/
  CLAUDE.md                 # AI operating contract
  docs/                     # governing documents (this folder)

  app/                      # Next.js App Router — the only routing layer
    layout.tsx              # <html lang>, fonts, NextIntlClientProvider, the one <Toaster/>
    page.tsx                # composes navbar + sections + footer in order — nothing else
    globals.css             # THE token source (shadcn CSS variables + Tailwind v4 @theme)
    fonts/                  # local font files (next/font/local)
    favicon.ico

  components/
    sections/               # one file per landing section; composed only by app/page.tsx
    shared/                 # page chrome around the sections: navbar, footer
    card/                   # presentational building blocks used by sections
    ui-costom/              # project primitives: Container, LanguageSwitcher
    ui/                     # shadcn/ui primitives (CLI-generated, near-untouched)
      form/                 # RHF field wrappers (FormTextInput) over ui/form.tsx
    icons.tsx               # hand-drawn SVG icon components

  hooks/                    # generic client hooks — no JSX, no copy
  lib/                      # pure helpers: utils.ts (cn); validation.ts + schemas/ arrive with the first form
  i18n/
    request.ts              # next-intl config: locale from cookie → messages; the Locale type
    messages/               # en.json, ru.json — identical key sets
  public/                   # static files served as-is — everything here is publicly downloadable

  components.json           # shadcn CLI config (ui → @/components/ui, css → app/globals.css)
  next.config.ts            # next-intl plugin, SVGR loader
  eslint.config.mjs         # flat config incl. jsx-a11y + simple-import-sort
  postcss.config.mjs        # Tailwind v4
  tsconfig.json             # strict; alias @/* → project root
  Dockerfile, Makefile, .gitlab-ci.yml   # delivery
```

## Import direction

```text
app/                        # route files: compose chrome + sections
  ▼
components/sections/        # one per landing block       ┐ same level — sections never import
components/shared/          # navbar, footer              ┘ each other or chrome, and vice versa
  ▼
components/card/            # presentational building blocks
  ▼
components/ui-costom/       # project primitives
  ▼
components/ui/              # shadcn primitives
components/icons.tsx        # SVG icon components
  ▼
hooks/                      # generic client hooks
  ▼
lib/                        # pure helpers — import nothing from the project
```

`i18n/request.ts` may be imported anywhere, but only for its `Locale`
type (`import type`); message files are loaded by `i18n/request.ts` alone.

## Rules

- **Imports point downward only** (graph above); a folder may skip levels
  downward. An upward import is a bug even if it "works".
- **Sections never import other sections or the chrome**, and the chrome
  never imports sections. A block two sections need moves down into
  `card/` (presentational) or `ui-costom/` (primitive).
- **`app/page.tsx` stays a list of sections** — no markup, data or logic
  beyond the `<main>` wrapper.
- **`@/` alias for anything outside the current folder**; relative `./`
  only within the same folder. `../` is never used.
- `components/ui/` belongs to the shadcn CLI (`components.json`): customize
  through `className`/`cva` variants at the call site, never by forking a
  primitive into another folder.
- `hooks/` holds generic hooks only; a hook used by one component stays in
  that component's file until a second consumer appears.
- Don't create empty folders; don't add a folder "for later".

## Known deviations (tracked debt, not precedent)

- Most cross-folder imports are relative (`../ui-costom/container`,
  `../ui/button`, `../form`) instead of `@/` — migrate when touching a
  file.
- `components/ui-costom/` — the folder name is a typo of "custom".
  Renaming touches every import: a separate `chore` commit, with sign-off.
- `components/ui-costom/button.tsx` and `dropdown-menu.tsx` are unused
  copies of `components/ui/*` — delete them; never import them.
- `components/ui-costom/StickyPhoneSection.tsx` is unused, and it is a
  section living in the primitives folder.
- `components/ui-costom/languageSwitcher.tsx.tsx` has a double extension
  (imported as `languageSwitcher.tsx`).
- Two READMEs: `README.md` is the untouched GitLab template, while
  `README copy.md` holds the actual getting-started — merge them into one
  `README.md`.
