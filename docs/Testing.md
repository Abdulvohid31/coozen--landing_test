# Testing

## Project charter

Per the project's working agreement, **tests are written when explicitly
requested** — not by default with every change. What is _always_ required
instead is manual verification in the browser (`Section-Standard.md`
definition of done).

This document defines the standard for when tests _are_ requested, so they
land consistently.

## Stack (added on first use, with sign-off per the dependency rule)

- **Vitest** — runner.
- **@testing-library/react** + **@testing-library/user-event** — component
  tests that assert behavior, not implementation.
- **Playwright** — only if end-to-end smoke tests are requested (the page
  renders in every locale, anchors scroll, the language switch persists).

## Conventions

- Tests are **colocated**: `FaqCard.test.tsx` next to `FaqCard.tsx`.
- Test the contract, not internals: render, interact like a user, assert
  visible outcomes. No snapshot-everything, no exports created only for
  tests.
- No test may depend on execution order or shared mutable state.

## What to prioritize when asked

1. **i18n key parity** — `ru.json`, `uz.json` and `en.json` have identical
   key sets.
   Cheap, and it guards the most visible class of bug.
2. Zod schemas (validation rules, refinements).
3. Locale resolution in `i18n/request.ts` (an unsupported locale falls
   back to the default) and `detectMobilePlatform` (`lib/detect-platform.ts`).
4. Interactive leaves: FAQ accordion, audience tabs, language switcher —
   keyboard included.
