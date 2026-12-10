# Performance

A landing page is judged on its first load: Core Web Vitals (LCP, CLS,
INP) are the budget.

## Rendering

- **Server Components by default** — static structure and copy ship as
  HTML, not JavaScript. `"use client"` only on leaves that need state,
  effects, browser APIs or framer-motion (`Architecture.md`).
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

- `next/font` only (Inter + local Days One in `app/layout.tsx`) — never a
  `<link>` to Google Fonts or a CSS `@import`.

## Motion

- Animate `transform`/`opacity`; nothing may move layout after load.
- Scroll-linked effects (`useScroll`) only where the design calls for
  them — each one runs on every scroll frame.

## Bundle

- The `/` route's **First Load JS** in the `pnpm build` output is the
  number to watch; mention it in the merge request when a change moves it
  noticeably.
- No new dependency without sign-off; one library per job (one animation
  library, one icon set).

## SEO & metadata

- `app/layout.tsx` exports `metadata` — or `generateMetadata` for a
  localized title/description — with an Open Graph/Twitter image, and
  `<html lang>` matches the active locale.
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
- Unreferenced files in `public/`: `aiImage2.png`, `aiImage4.png`,
  `card1.png`, `ladder.png`, and a PDF (`Security.md`).
- Two animation packages are installed (`framer-motion` and `motion`);
  only `framer-motion` is imported.
- `metadata` is a placeholder (title and description are both "Coozin"):
  not localized, no Open Graph image.
