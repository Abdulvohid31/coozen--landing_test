# Security

The landing has no authentication and no user accounts. Its attack
surface is what it serves publicly, what it reads from the request
(cookies, query string) and — once one exists — the form submission path.

## Secrets & configuration

- **No secrets in the repo.** `.env*` is git-ignored; document required
  keys in an `.env.example` when the first one appears.
- Only `NEXT_PUBLIC_*` variables reach the browser — never put a secret
  behind that prefix. Server-only values (e.g. a form-delivery token) are
  read only in server code (route handlers, Server Actions).
- **Everything in `public/` is publicly downloadable** — no personal or
  internal documents there.

## Untrusted input

- Cookies, query params, headers and form data are untrusted — validate
  before use. Example: the `locale` cookie is checked against the
  supported locales before it selects a messages file.
- **No `dangerouslySetInnerHTML`** without a sanitizer; never interpolate
  user input into URLs by hand — build them with `URL`/`URLSearchParams`.
- A public form endpoint validates server-side with the same Zod schema
  as the client. Abuse protection (rate limit, captcha, honeypot) is
  agreed with the user before the form ships.

## Links & third parties

- External links opened in a new tab carry `rel="noopener noreferrer"`.
- Third-party scripts (analytics, chat widgets, pixels) are a product
  decision — added only with sign-off, through `next/script` with an
  explicit loading strategy.

## Client storage

- The `locale` cookie holds a non-sensitive preference (`SameSite=Lax`).
  Never store personal data in client-readable cookies or `localStorage`.

## Dependencies

- Dependency additions require sign-off (supply-chain surface); the pnpm
  lockfile is committed.

## Infra-layer (flag, don't patch)

CSP, `X-Frame-Options`, HSTS and `Referrer-Policy` belong to the reverse
proxy / hosting layer — or to `headers()` in `next.config.ts` if the user
decides so. If they're absent at deploy time, flag it; don't add them
silently.

## Known deviations

- `i18n/request.ts` uses the `locale` cookie unchecked: any unsupported
  value makes the messages `import()` throw and the page fail to render.
- `public/` contains an unreferenced PDF named after a person — anyone who
  requests its URL can download it. Confirm it belongs there; otherwise
  delete it.
