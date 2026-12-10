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
  before use. Example: the URL locale is checked with `isLocale()`
  (`i18n/routing.ts`) before it selects a messages file; the `User-Agent`
  on `/download` only picks between two configured store URLs.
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

- The `NEXT_LOCALE` cookie (next-intl) holds a non-sensitive preference.
  Never store personal data in client-readable cookies or `localStorage`.

## Dependencies

- Dependency additions require sign-off (supply-chain surface); the pnpm
  lockfile is committed.

## Response headers & delivery

- `headers()` in `next.config.ts` sets `X-Content-Type-Options`,
  `Referrer-Policy`, `X-Frame-Options` (+ CSP `frame-ancestors 'none'`)
  and `Permissions-Policy` on every response.
- A full CSP is deliberately not set: Next inline scripts and GA need a
  nonce-based policy — decide it with the user first. HSTS and TLS belong
  to the reverse proxy; if absent at deploy time, flag it.
- The Docker image runs as a non-root user from the Next standalone output;
  `.dockerignore` keeps `.env*` and `.git` out of the build context.
  `NEXT_PUBLIC_*` values are inlined at build time, so they are passed as
  build args; server-only secrets (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`)
  are runtime environment only.

## Form submission path

- `lib/server/submit-lead.ts` re-validates with the form's Zod schema,
  checks the honeypot, minimum fill time and an in-memory per-IP rate limit
  (`lib/server/anti-spam.ts`), then delivers through the `LEAD_DELIVERY`
  adapter. The rate limit is per process — it is not a substitute for a limit
  at the proxy, and `X-Forwarded-For` is only trustworthy behind one.

## Infra-layer (flag, don't patch)

HSTS, TLS and a full CSP belong to the reverse proxy / hosting layer. If
they're absent at deploy time, flag it; don't add them silently.
