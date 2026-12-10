# Performance

A landing page is judged on its first load: Core Web Vitals (LCP, CLS,
INP) are the budget.

## Rendering

- **Server Components by default** — static structure and copy ship as
  HTML, not JavaScript. `"use client"` only on leaves that need state,
  effects, browser APIs, GSAP or three.js (`Architecture.md`).
- A client leaf receives server-rendered `children` instead of pulling a
  whole section onto the client.
- Heavy, below-the-fold, client-only widgets load with `next/dynamic`.
- Avoid gratuitous `React.memo`/`useCallback` — apply them where profiling
  justifies it.

## Images

- Every raster image goes through `next/image` with `width`/`height` (or
  `fill` + `sizes`) — no layout shift, a responsive `srcset`.
- The hero (LCP) image has `priority`; nothing else does.
- Source files are sized for their largest rendered size at 2× — not
  multi-megabyte exports. `next/image` does not optimize SVG: keep SVGs
  vector and small; an SVG wrapping an embedded bitmap should be a
  PNG/WebP instead.
- `public/` holds only referenced files.

## Fonts

- `next/font` only (Inter + local Days One in `app/[locale]/layout.tsx`) — never a
  `<link>` to Google Fonts or a CSS `@import`.

## Motion

- Animate `transform`/`opacity`; nothing may move layout after load.
- Scroll-linked effects (ScrollTrigger `scrub`) only where the design
  calls for them — each one runs on every scroll frame.
- The above-the-fold entrance is CSS (`rise-in-sequence` in
  `globals.css`), so the LCP text never waits for JavaScript. GSAP takes
  over below the fold (`Reveal`) and for anything scroll- or
  pointer-driven.
- **3D is an enhancement, never content.** The static image renders
  first (it can be the LCP element); the three.js module is imported
  only once the browser is idle, and not at all under
  `prefers-reduced-motion`, Save-Data or without WebGL 2. A scene renders
  only while on screen, caps the pixel ratio (2, or 1.5 on small
  screens) and disposes its GPU resources on unmount.

## Bundle

- The `/[locale]` route's **First Load JS** in the `pnpm build` output is the
  number to watch; mention it in the merge request when a change moves it
  noticeably.
- No new dependency without sign-off; one library per job (one animation
  library — GSAP; one 3D library — three.js, never in the first-load
  bundle; one icon set).

## SEO & metadata

- The root layout sets `metadataBase` (from `NEXT_PUBLIC_SITE_URL`) and
  the title template; each page's `generateMetadata` calls
  `buildMetadata()` from `lib/seo.ts`, which adds the canonical URL,
  `hreflang` alternates (incl. `x-default`) and Open Graph fields.
  Titles and descriptions are translated copy.
- `<html lang>` matches the URL locale. Indexable pages are listed in
  `INDEXED_PATHS` (`lib/seo.ts`) and feed `app/sitemap.ts`; utility pages
  (`/download`) are `noindex`.
- `robots.txt` allows crawling only when `SITE_INDEXING=true` (production).
- Copy is in the server-rendered HTML, so crawlers see it — one more
  reason to keep text in Server Components.

## Known deviations

- All nine sections are client components — the whole page hydrates
  (`Section-Standard.md`).
- The hero image (`aiImage.png`) has no `priority`, and no image passes
  `sizes`.
- Oversized sources: `iiImage.png` (2.6 MB), `mobile1.png` (2.5 MB),
  `aiImage.png` (1.2 MB), `mobile.png` (1 MB), `ChatGPT.png` (0.9 MB). And
  `logo.svg` (1.7 MB) is a 66×66 SVG wrapping an embedded bitmap — served
  as-is, since `next/image` doesn't optimize SVG.
- No page has a translated title/description or an Open Graph image yet —
  the copy comes from the client.
