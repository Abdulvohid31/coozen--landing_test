# Forms

React Hook Form + Zod, rendered through shadcn `components/ui/form.tsx`.
No form is wired on the page yet — this is the standard the first one (a
lead/contact form, a newsletter field) must follow.

## One schema, one source of truth

- A Zod schema defines validation rules, the inferred TypeScript types and
  default values — never three hand-maintained things that can drift.
- Schemas live in `lib/schemas/<name>.schema.ts`, named `<name>Schema`
  (`contactSchema`). When a transform bridges form values and payload
  (trimming, empty string → `undefined`), export both `z.input<>` (form
  values) and `z.output<>` (payload).
- Validation messages are **i18n keys** (`"validation.required"`),
  resolved at render time by `FormMessage` (it calls `t()` on the
  message) — never translated strings baked into the schema.

## Field wrappers (`components/ui/form/`)

- `FormTextInput` pairs the shadcn `Input` (or a textarea, via
  `isMultiLine`) with `FormField`/`FormItem`/`FormLabel`/`FormMessage`;
  its `label` and `placeholder` props are i18n keys.
- A section never wires `Controller`/`useController` by hand — it composes
  wrappers. A new field type (phone, select, checkbox) gets a new wrapper
  in `components/ui/form/`, built the same way.
- Every field has a visible label — a placeholder is never a label.
  Required fields carry a marker on the label, matching the schema.

## Shared validation primitives (`lib/validation.ts`)

- Phone, email and required-string rules are defined once and composed
  per form with `.extend()`/`.refine()` — never a second hand-typed regex.

## Behavior rules

- Cross-field rules are Zod `.refine()`/`.superRefine()` — declarative,
  not imperative `onChange` handlers.
- Validate on blur and on submit (`mode: "onBlur"`) — not on every
  keystroke.
- Preserve entered values across a failed submission — never clear a form
  because the server rejected it.
- On a failed submit, focus the first invalid field (RHF's default
  `shouldFocusError`); errors render inline under their fields.
- The submit button is the section's one primary button, disabled with a
  busy state while submitting; success and failure each show a toast
  (sonner).
- Autofocus only when the form is the sole content of its view — never
  inside a dialog or a mid-page section.

## Submission

- Where a form sends its data (a route handler, a Server Action, a
  third-party CRM or bot) is a product decision — ask; never invent an
  endpoint.
- The server side re-validates with the **same** schema; client
  validation is UX only (`Security.md`).

## Known deviations

- `FormTextInput` styles with hex/px one-offs (`text-[#344054]`,
  `text-[22px]`, `rounded-[20px]`), hand-rolls its textarea instead of a
  shadcn `Textarea` primitive, and colors errors `text-red-700` instead of
  the `destructive` token.
