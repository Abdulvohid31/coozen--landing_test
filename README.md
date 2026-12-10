# Coozin Landing

Public marketing site for Coozin. Next.js 15 (App Router), React 19,
TypeScript, Tailwind CSS v4, shadcn/ui and next-intl (`ru` default, `uz`,
`en`; the locale is the first URL segment).

## Getting started

Requires Node.js 22 and pnpm (`corepack enable`).

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                     # http://localhost:3004
```

| Command       | What it does                                 |
| ------------- | -------------------------------------------- |
| `pnpm dev`    | Dev server on :3004 (Turbopack)              |
| `pnpm build`  | Production build — also typechecks and lints |
| `pnpm start`  | Serves the build on :3004                    |
| `pnpm lint`   | ESLint (flat config); `--fix` sorts imports  |
| `pnpm format` | Prettier `--write`                           |

## Environment

Every variable is documented in [`.env.example`](.env.example). Set
`SITE_INDEXING=true` on production only — every other environment serves a
`robots.txt` that disallows crawling.

## Deployment

The Docker image (`Dockerfile`, `node:22`, `pnpm build` → `pnpm start` on
port 3004) is built and deployed by GitLab CI through the shared
`ops/ci-cd` templates (`.gitlab-ci.yml`).

## Contributing

Read [`CLAUDE.md`](CLAUDE.md) and [`docs/`](docs/) before writing code —
start with [`docs/Architecture.md`](docs/Architecture.md). Branches,
commits and merge requests follow
[`docs/Git-Workflow.md`](docs/Git-Workflow.md).
