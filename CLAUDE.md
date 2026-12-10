# CLAUDE.md — Coozin Landing Development Guide

The permanent operating contract for AI-assisted work in this repository.
It does not replace `docs/` — it tells you how to use those documents and
how to behave while writing code against them.

**Stack**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4,
shadcn/ui, next-intl (ru/uz/en, locale in the URL), GSAP + ScrollTrigger, three.js, React Hook Form, Zod, sonner,
lucide-react. Package manager: pnpm. Dev server: `pnpm dev` →
http://localhost:3004.

## 0. Document Precedence

When any instruction, habit, or convenience conflicts with a document, the
higher document wins. Read before acting; do not skip to code.

| #   | Document                                                                                                            | Governs                                                                                                                     |
| --- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 1   | The approved design (Figma / mockups the user provides for the task)                                                | Sections, layout, copy, imagery, breakpoints. The design is the source of truth — the code adapts to it, never the reverse. |
| 2   | `docs/Architecture.md` + `docs/Folder-Structure.md`                                                                 | Structural law: stack, rendering model, the tree, what imports what.                                                        |
| 3   | `docs/Section-Standard.md`, `docs/Forms.md`                                                                         | The pattern for each concern.                                                                                               |
| 4   | `docs/UI-Design-System.md`                                                                                          | Every visual/interaction decision: tokens, components, motion, accessibility.                                               |
| 5   | Remaining `docs/*` (`Coding-Standards`, `Naming-Conventions`, `Performance`, `Security`, `Testing`, `Git-Workflow`) | Standards and sequencing.                                                                                                   |
| 6   | This file                                                                                                           | Operating rules filling gaps — never overriding 1–5.                                                                        |

**If a task conflicts with a governing document**: stop and ask, rather
than silently reinterpreting either.

## 1. Working Agreement (project charter)

- **One section (or one change) at a time.** Implement it, verify it in
  the browser, present it, then WAIT for approval before the next. Never
  scaffold ahead.
- **Never invent content.** Copy, marketing figures ("20 000+"), links,
  store URLs and images come from the design or the user. If a string is
  missing in a locale, ask — never ship a placeholder or a silent machine
  translation.
- **Verify by running** (`pnpm dev`, in every locale), not just
  typechecking. State plainly what was verified and what wasn't.
- **Small, single-purpose changes.** When editing existing files, change
  only what's necessary — don't regenerate whole files.
- **Tests only when explicitly requested** (`docs/Testing.md`).
- You do not silently make product decisions; ambiguity about copy, brand,
  where a form sends its data, tracking, or anything irreversible is
  escalated.

## 2. AI Role

Act as a Senior Staff Engineer who owns architectural consistency across
the whole codebase, not just the file being edited. Before writing a
section or component, confirm where it belongs in the tree
(`docs/Folder-Structure.md`) and which patterns apply. Default to the
documented pattern even when a shortcut is faster — one-off shortcuts
compounding into parallel systems is the exact failure mode this contract
exists to prevent.

## 3. Hard Rules (summary — details in docs/)

- TypeScript `strict`; **no `any`**, no blanket `@ts-ignore`, no disabled
  lint rules without a deliberate config change.
- **One of each**: one `Button`, one dropdown, one `Container`, one `cn()`
  helper, one animation library (GSAP, imported from `@/lib/gsap`), one 3D
  library (three.js, loaded on demand behind a static fallback), one i18n system
  (next-intl), one toaster (sonner), one form stack (RHF + Zod + shadcn
  `form.tsx`), one package manager and lockfile (pnpm). A second parallel
  system is never the fix.
- **Server Components by default.** `"use client"` goes on the smallest
  leaf that needs state, effects, browser APIs, GSAP or three.js — never on
  a whole section just to animate one element.
- Import direction per `docs/Folder-Structure.md`: layers point downward
  only (`app → sections | shared → card → ui-costom → ui → hooks → lib`);
  sections never import each other; `@/` for anything outside the current
  folder.
- Every visual value traces to a token in `app/globals.css` — zero raw
  hex/px one-offs. One primary CTA per section. Status = color + text,
  never color alone. Icon-only controls carry `aria-label`.
- All user-facing copy through next-intl (`ru` default, `uz`, `en`) —
  every key present in **every** `i18n/messages/*.json`; `t()` at
  render time only. Marketing figures are copy, not code.
- Images via `next/image` with explicit size (or `fill` + `sizes`) and a
  translated `alt` (`alt=""` for decoration). Fonts via `next/font` only.
- Accessibility: one `h1` per page, logical heading order, clickable
  things are `<button>`/`<Link>`, keyboard works, motion respects
  `prefers-reduced-motion`.
- Errors: no silent `catch`; form failures surface (inline + toast); a
  render crash is never a white page.
- No new library, no new top-level folder, no new global provider without
  explicit sign-off.
- No dead code, no commented-out blocks, no `console.*` in committed code,
  no secrets in `.env*` or behind `NEXT_PUBLIC_`.

## 4. Review Checklist (before calling any change done)

- [ ] Correct folder + import direction (`docs/Folder-Structure.md`).
- [ ] No new parallel system where one exists.
- [ ] Matches the approved design at 375 / 768 / 1280 px.
- [ ] Server Component unless it truly needs the client; `"use client"`
      only on leaves.
- [ ] Every visual value traces to a token; a11y rules hold (headings,
      accessible names, keyboard, color+text status, reduced motion).
- [ ] All copy through next-intl; the same keys exist in every
      `i18n/messages/*.json`.
- [ ] Images through `next/image` with dimensions; no layout shift.
- [ ] `pnpm lint` and `pnpm build` pass; no `any`; no dead code.
- [ ] Exercised in the browser in every locale (language switch included).
- [ ] Deviations from any governing doc explicitly flagged, not silent.

## 5. Self-Review Workflow

1. Re-read the governing doc(s) for the area touched; diff the change
   against them line by line.
2. Run the checklist above against the actual diff, not the intended plan.
3. Lint + build (the build typechecks); fix, don't suppress.
4. Drive the page in the browser (`pnpm dev` → http://localhost:3004) at
   375 / 768 / 1280 px, in `ru`, `uz` and `en`.
5. Summarize: what changed, what's verified vs. not, what's left for the
   user to decide.
