# Git Workflow

## Branches

- `main` — always buildable (`pnpm build` + `pnpm lint` clean).
- One branch per section or fix:
  - `feat/<section>` — `feat/faq`, `feat/contact-form`
  - `fix/<short-slug>` — `fix/en-missing-messages`
  - `chore/<slug>` — tooling, docs, renames
- A branch maps to **one concern**. A "quick fix" touching structure, a
  section and styling in one diff gets split.

## Commits

Conventional Commits, English, imperative mood:

```text
feat(faq): move questions and answers to i18n messages
fix(i18n): fall back to the default locale for a missing key
chore(docs): add CLAUDE.md and coding standards
```

- Scope = section or folder name.
- A commit compiles. No "WIP" commits on a branch offered for review.
- A `package.json` change commits its `pnpm-lock.yaml` update in the same
  commit — the Docker build installs with `--frozen-lockfile`.
- Never commit: `.env*`, `.next/`, `node_modules/`, editor junk. The pnpm
  lockfile IS committed, and it is the only lockfile.

## Merge requests (GitLab)

- One section (or one fix) per MR — reviewable in one sitting.
- The description covers: what changed, which docs govern it, what was
  verified in the browser (and what wasn't), any deviation from a
  governing document (explicitly flagged).
- Before opening: `pnpm build`, `pnpm lint`, and the `CLAUDE.md` review
  checklist against the actual diff.

## CI/CD

`.gitlab-ci.yml` includes the shared build and deploy templates from
`ops/ci-cd`; the image is built from `Dockerfile` (`pnpm install
--frozen-lockfile` → `pnpm run build`). Don't assume CI lints — run
`pnpm lint` locally.

## Cadence (charter)

A branch is merged only after the user approves the verified result. The
next branch starts from the updated `main` — never stack unapproved
branches.

## Known deviations

- `husky` is installed (`"prepare": "husky"`), but there is no `.husky/`
  directory and no `lint-staged` config — no pre-commit check runs.
