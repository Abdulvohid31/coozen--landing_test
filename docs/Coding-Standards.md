# Coding Standards

## TypeScript

- **`strict: true`, no escape hatches.** No `noImplicitAny: false`, no
  blanket `// @ts-ignore`. A targeted `// @ts-expect-error` with a one-line
  reason is acceptable only for a genuine third-party type gap.
- **No `any`.** Use `unknown` + narrowing, a generic, or a proper interface.
  If a third-party payload is untyped, define an interface for it.
- **Types are derived, not duplicated.** Form types come from
  `z.infer<typeof schema>` (or `z.input`/`z.output` when the schema
  transforms); the locale type is the `Locale` union from
  `i18n/request.ts` — never a second hand-typed `"en" | "ru"`.
- **`import type` for type-only imports.**
- **Enum-likes are `as const` objects/arrays + a union type**, never
  TypeScript `enum`.
- Props are typed with an `interface` or `type` declared next to the
  component; `children` is `React.ReactNode`.

## Files

- **`.tsx` only if the file renders JSX**; otherwise `.ts`.
- One React component per file for anything exported; small private
  helpers may colocate.
- **Next.js route files** (`page.tsx`, `layout.tsx`, `error.tsx`,
  `not-found.tsx`, …) use **default exports** — the framework requires
  it. Everything else uses **named exports**.
- `"use client"` is the first line of a client file, before the imports —
  and only where `Architecture.md` (Rendering model) says it belongs.

## Comments

- **No comments explaining _what_ the code does** — name things so the code
  reads on its own.
- A comment exists only for a non-obvious _why_: a workaround, a hidden
  constraint, a browser quirk, a design decision the code can't express.

## Hygiene

- **No dead code.** No commented-out blocks, no orphaned exports or files,
  no `-old`/`-new`/`copy` pairs, no unused dependencies or assets. If it's
  unused, delete it in the same change.
- **No `console.*` in committed code** — `no-console` is an `error` in
  `eslint.config.mjs`.
- **No silent `catch`.** Every catch handles the error meaningfully
  (user-facing message, fallback) or rethrows.
- **No hand-copied validation regexes** — shared primitives live in
  `lib/validation.ts` (`Forms.md`).
- **Disabling a lint rule inline is exceptional, never routine.** An inline
  `eslint-disable-next-line` requires a comment justifying _why_ the rule is
  wrong at that exact line, and reviewer sign-off. If a rule is wrong for
  the whole project, change `eslint.config.mjs` deliberately and say so in
  the merge request. Current accepted inline instances: none.

## Formatting

- Prettier is the formatter (no `.prettierrc` — Prettier defaults: double
  quotes, semicolons, trailing commas). ESLint checks correctness and
  import order (`simple-import-sort`; `pnpm lint --fix` sorts imports).
- Run `pnpm lint` and `pnpm build` (which typechecks) before declaring any
  change done.

## Language

- **Code, identifiers, comments: English.**
- **User-facing strings: English (default) and Russian**, always through
  next-intl keys — never hardcoded in components
  (`UI-Design-System.md` → Language).

## Known deviations (to fix, not to copy)

- `eslint.config.mjs` turns `react-hooks/exhaustive-deps` **off**
  project-wide. Write complete dependency arrays anyway; re-enabling the
  rule is a deliberate config change.
- The tree is not uniformly Prettier-formatted (mixed quotes and
  semicolons, e.g. `i18n/request.ts`, `components/ui-costom/container.tsx`).
  Format the files you touch; a repo-wide `pnpm format` is its own
  formatting-only commit.
- Section, card and chrome components use default exports; some type-only
  imports lack `type` (`Locale` in `languageSwitcher.tsx.tsx`).
- `components/sections/faq.tsx` hardcodes its questions and answers in
  Russian instead of i18n keys.
- Dead code: the commented-out `ScrollRunner` import in `app/page.tsx`;
  the unused `components/ui-costom/button.tsx`, `dropdown-menu.tsx` and
  `StickyPhoneSection.tsx`; the `motion` dependency (everything imports
  `framer-motion`).
