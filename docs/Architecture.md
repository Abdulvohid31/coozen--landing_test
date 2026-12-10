# Architecture

Coozin landing — the public marketing site for Coozin, a services
marketplace where Coozin AI helps customers find verified specialists. One
page, built with the Next.js App Router. This document is the top of the
documentation tree; every other file in `docs/` details one slice of what
is defined here.

## Stack

| Concern         | Choice                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| Framework       | Next.js 15 App Router + React 19, TypeScript `strict`                                                                |
| Styling         | Tailwind CSS v4 (`@tailwindcss/postcss`) + shadcn/ui "new-york" (tokens in `app/globals.css`)                        |
| i18n            | next-intl 3 — `en` (default) + `ru`, locale kept in a cookie                                                         |
| Animation       | framer-motion                                                                                                        |
| Forms           | React Hook Form + Zod + shadcn `form.tsx` (`Forms.md`)                                                               |
| Feedback        | sonner — one `<Toaster/>` mounted in `app/layout.tsx`                                                                |
| Icons & SVG     | lucide-react for UI icons; `.svg` files can import as components (`@svgr/webpack` in `next.config.ts`)               |
| Fonts           | `next/font`: Inter (`--font-inter`), Days One local (`--font-days-one`)                                              |
| Lint / format   | ESLint 9 flat config (next/core-web-vitals, typescript-eslint, react-hooks, jsx-a11y, simple-import-sort) + Prettier |
| Package manager | pnpm — `pnpm-lock.yaml` is the one lockfile                                                                          |
| Delivery        | Docker image (`node:22`; `pnpm build` → `pnpm start` on port 3004), built and deployed by GitLab CI                  |

## Rendering model

- `app/layout.tsx` (server) loads the fonts, reads the locale and messages
  with next-intl's server APIs, sets `<html lang>`, wraps the tree in
  `NextIntlClientProvider` and mounts the one `<Toaster/>`.
- `app/page.tsx` (server) only composes the navbar, the sections (inside
  `<main>`) and the footer in display order — no markup or logic of its
  own.
- **Server Components by default.** A section renders its structure and
  translated copy on the server (`useTranslations` in a non-async Server
  Component, `await getTranslations()` from `next-intl/server` in an async
  one). Interactivity and animation live in small `"use client"` leaves
  that receive server-rendered children or props.
- Reading the locale cookie (`cookies()` in `i18n/request.ts`) makes the
  page render dynamically per request. Moving the locale into the URL (a
  `[locale]` segment + middleware) would change routing, SEO and caching —
  an architecture change that needs sign-off.

## i18n model

- `i18n/request.ts` resolves the locale from the `locale` cookie (fallback
  `en`) and loads `i18n/messages/<locale>.json`.
- The supported locales are the `Locale` union in `i18n/request.ts`
  (`"en" | "ru"`). Adding one means a complete messages file (identical
  key set), the union, and a switcher entry.
- `LanguageSwitcher` (`components/ui-costom/`) writes the cookie and calls
  `router.refresh()`; there is no locale in the URL.
- The message files are the only home of user-facing copy — marketing
  figures included (`UI-Design-System.md` → Language).

## Errors

- A render error lands on a recoverable screen: `app/error.tsx` (segment
  errors), `app/global-error.tsx` (root layout errors) and
  `app/not-found.tsx` (unknown paths) — never a white page.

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

- **`i18n/messages/en.json` — the default locale — holds 5 keys;
  `ru.json` holds 34.** English visitors get missing-message fallbacks for
  most of the page. Highest-priority debt.
- `i18n/request.ts` trusts the cookie value: an unsupported locale (e.g.
  `locale=uz`) makes the messages `import()` throw. Validate against the
  supported locales and fall back to `en` (`Security.md`).
- No `app/error.tsx`, `app/global-error.tsx` or `app/not-found.tsx` yet —
  Next's defaults show.
- `app/page.tsx` has no `<main>` landmark (`Section-Standard.md`).
