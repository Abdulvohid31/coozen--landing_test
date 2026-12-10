# Folder Structure

The tree is fixed. No new top-level folder appears without updating this
document and getting explicit sign-off.

```text
coozin-landing/
  CLAUDE.md                 # AI operating contract
  docs/                     # governing documents (this folder)

  app/                      # Next.js App Router — the only routing layer
    [locale]/               # every page lives under the locale segment
      layout.tsx            # root layout: locale check, <html lang>, fonts, NextIntlClientProvider, <Toaster/>
      page.tsx              # home: composes navbar + sections + footer in order — nothing else
      <route>/page.tsx      # one folder per page (e.g. download/)
      error.tsx             # translated error screen
      not-found.tsx         # translated 404
      [...rest]/page.tsx    # catch-all → notFound(), so unknown paths get the translated 404
    global-error.tsx        # last-resort screen when the root layout itself fails
    robots.ts, sitemap.ts   # generated from lib/seo.ts
    globals.css             # THE token source (shadcn CSS variables + Tailwind v4 @theme)
    fonts/                  # local font files (next/font/local)
    favicon.ico

  components/
    sections/               # one file per page section; composed only by app/[locale]/**/page.tsx
    shared/                 # page chrome around the sections: navbar, footer
    card/                   # presentational building blocks used by sections
    ui-costom/              # project primitives: Container, LanguageSwitcher, StatusScreen
    ui/                     # shadcn/ui primitives (CLI-generated, near-untouched)
      form/                 # RHF field wrappers (FormTextInput) over ui/form.tsx
    icons.tsx               # hand-drawn SVG icon components

  hooks/                    # generic client hooks — no JSX, no copy
  lib/                      # pure helpers: utils.ts (cn), site-config.ts (env), seo.ts, detect-platform.ts,
                            # gsap.ts (GSAP + plugins, registered once);
                            # validation.ts + schemas/ arrive with the first form
  i18n/
    routing.ts              # defineRouting: locales, default, prefix; Locale type + isLocale()
    navigation.ts           # locale-aware Link / useRouter / usePathname / redirect
    request.ts              # next-intl config: validated locale → messages (default-locale fallback)
    messages/               # ru.json, uz.json, en.json — identical key sets
  middleware.ts             # next-intl middleware: locale prefix redirects
  public/                   # static files served as-is — everything here is publicly downloadable

  components.json           # shadcn CLI config (ui → @/components/ui, css → app/globals.css)
  next.config.ts            # next-intl plugin, SVGR loader
  .env.example              # every environment variable, documented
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

`i18n/routing.ts` and `i18n/navigation.ts` may be imported from any
layer (they are configuration, like `lib/`). Message files are loaded by
`i18n/request.ts` alone.

## Rules

- **Imports point downward only** (graph above); a folder may skip levels
  downward. An upward import is a bug even if it "works".
- **Sections never import other sections or the chrome**, and the chrome
  never imports sections. A block two sections need moves down into
  `card/` (presentational) or `ui-costom/` (primitive).
- **A `page.tsx` stays a list of sections** — no markup, data or logic
  beyond the `<main>` wrapper, `generateMetadata` and the locale setup.
  (`/download` is the exception: its whole job is a redirect, so the
  fallback markup lives in the page.)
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
