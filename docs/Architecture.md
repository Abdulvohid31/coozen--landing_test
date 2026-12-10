# Architecture

Coozin landing — the public marketing site for Coozin, a services
marketplace where Coozin AI helps customers find verified specialists. A
multi-page, multi-locale site built with the Next.js App Router. This document is the top of the
documentation tree; every other file in `docs/` details one slice of what
is defined here.

## Stack

| Concern         | Choice                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| Framework       | Next.js 15 App Router + React 19, TypeScript `strict`                                                                |
| Styling         | Tailwind CSS v4 (`@tailwindcss/postcss`) + shadcn/ui "new-york" (tokens in `app/globals.css`)                        |
| i18n            | next-intl 3 — `ru` (default), `uz`, `en`; the locale is the first URL segment (`/ru/...`)                            |
| Animation       | GSAP 3 + ScrollTrigger, registered once in `lib/gsap.ts`; CSS keyframes only for the above-the-fold entrance         |
| 3D              | three.js — a module imported on demand by a client leaf, with a static image fallback (`card/HeroPhone.tsx`)         |
| Forms           | React Hook Form + Zod + shadcn `form.tsx` (`Forms.md`)                                                               |
| Feedback        | sonner — one `<Toaster/>` mounted in `app/[locale]/layout.tsx`                                                       |
| Icons & SVG     | lucide-react for UI icons; `.svg` files can import as components (`@svgr/webpack` in `next.config.ts`)               |
| Fonts           | `next/font`: Inter (`--font-inter`), Days One local (`--font-days-one`)                                              |
| Lint / format   | ESLint 9 flat config (next/core-web-vitals, typescript-eslint, react-hooks, jsx-a11y, simple-import-sort) + Prettier |
| Package manager | pnpm — `pnpm-lock.yaml` is the one lockfile                                                                          |
| Delivery        | Docker multi-stage, `output: "standalone"`, `node server.js` on :3004, non-root; GitLab CI                           |

## Rendering model

- There is no `app/layout.tsx`: `app/[locale]/layout.tsx` is the root
  layout. It validates the locale (`notFound()` otherwise), calls
  `setRequestLocale`, loads the fonts, sets `<html lang>`, wraps the tree
  in `NextIntlClientProvider` and mounts the one `<Toaster/>`.
- Every page lives under `app/[locale]/`. A page only composes the navbar,
  its sections (inside `<main>`) and the footer — no markup or logic of
  its own. Every page and layout calls `setRequestLocale(locale)` before
  any next-intl call so it stays statically rendered.
- Pages are prerendered per locale (`generateStaticParams` in the layout).
  A page that reads request data (`headers()`, e.g. `/download`) opts
  into dynamic rendering deliberately.
- **Server Components by default.** A section renders its structure and
  translated copy on the server (`useTranslations` in a non-async Server
  Component, `await getTranslations()` from `next-intl/server` in an async
  one). Interactivity and animation live in small `"use client"` leaves
  that receive server-rendered children or props.

## i18n model

- `i18n/routing.ts` (`defineRouting`) is the single list of locales, the
  default locale and the prefix mode (`always`). `Locale` and
  `isLocale()` derive from it — never a hand-typed union.
- `middleware.ts` (next-intl) redirects `/` and unprefixed paths to a
  locale (Accept-Language, then the `NEXT_LOCALE` cookie, then the
  default) and keeps the cookie in sync.
- `i18n/request.ts` validates the requested locale, loads
  `i18n/messages/<locale>.json`, and merges it over the default locale's
  messages so a missing key shows default-locale copy, never a raw key.
  The merge is a safety net, not permission to ship gaps.
- Links and navigation use `Link` / `useRouter` / `redirect` from
  `i18n/navigation.ts` (they keep the locale prefix) — never `next/link`
  or `next/navigation` routing for internal pages.
- `LanguageSwitcher` (`components/ui-costom/`) swaps the locale segment of
  the current path. Adding a locale means a complete messages file
  (identical key set), the `routing.locales` entry and a switcher label.
- The message files are the only home of user-facing copy — marketing
  figures included (`UI-Design-System.md` → Language).

## Errors

- A render error lands on a recoverable screen — never a white page:
  `app/[locale]/error.tsx` (segment errors, translated),
  `app/global-error.tsx` (root layout errors; no i18n provider, so its copy
  is in the default locale) and `app/[locale]/not-found.tsx`. Unknown
  paths under a locale reach it through the `app/[locale]/[...rest]`
  catch-all.

## Configuration

- Environment variables are documented in `.env.example` and read through
  `lib/site-config.ts` (public values) — never `process.env` scattered in
  components. `SITE_INDEXING=true` only on production; everywhere else
  `robots.txt` disallows all crawlers.
- SEO helpers (canonical, hreflang alternates, sitemap entries) live in
  `lib/seo.ts`; a new indexable page is added to `INDEXED_PATHS`.

## Runbook

```bash
pnpm install
pnpm dev       # http://localhost:3004 (Turbopack)
pnpm lint      # next lint (ESLint flat config); --fix sorts imports
pnpm build     # production build — also typechecks and lints
pnpm start     # serve the build on :3004
pnpm format    # Prettier --write
```

## Document map

| Document                | Answers                                                     |
| ----------------------- | ----------------------------------------------------------- |
| `Folder-Structure.md`   | Where does this file go, and what may it import?            |
| `Section-Standard.md`   | How is a landing section built, and when is it done?        |
| `UI-Design-System.md`   | Tokens, components, motion, layout, language, accessibility |
| `Forms.md`              | React Hook Form + Zod forms                                 |
| `Coding-Standards.md`   | TypeScript, files, comments, hygiene, formatting            |
| `Naming-Conventions.md` | Names of files, components, hooks, i18n keys, assets        |
| `Performance.md`        | Rendering, images, fonts, motion, bundle, metadata          |
| `Security.md`           | Secrets, untrusted input, public files, links, headers      |
| `Testing.md`            | Only when requested — then how                              |
| `Git-Workflow.md`       | Branches, commits, merge requests, CI                       |

## Known deviations (tracked debt, not precedent)

- **Locale message files are not at parity.** `ru.json` (default) holds the
  full page; `en.json` and `uz.json` hold only navigation and system
  screens, so `/en` and `/uz` render the rest in Russian through the
  fallback merge. Translations come from the client — never machine
  translation. Highest-priority debt.
- The default locale `ru` is a working assumption pending the client's
  decision (`i18n/routing.ts`, one line to change).
- Store URLs (`NEXT_PUBLIC_APP_STORE_URL` / `NEXT_PUBLIC_GOOGLE_PLAY_URL`)
  are not known yet: `/download` shows no badges and redirects nowhere
  until they are set.
