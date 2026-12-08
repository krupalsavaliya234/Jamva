# JAMVA Engineering Workflow

This document defines the mandatory Git, quality, testing, and CI/CD workflow for **JAMVA – Restaurant OS**.

## 1. Development Lifecycle

```text
Approved MD
→ Feature Branch
→ Implementation
→ Documentation Update
→ Lint & Format
→ Unit / Integration Tests
→ Build
→ Relevant E2E Tests
→ Git Diff Review
→ Automatic Conventional Commit
→ Automatic Feature Branch Push
→ Pull Request
→ Independent Review
→ Approved Merge
```

## 2. Git Branch & Commit Rules

- Never commit or push directly to `main`, `master`, or `develop`.
- Always work on a scoped branch (`feat/<topic>`, `fix/<topic>`, `chore/<topic>`, `docs/<topic>`, `test/<topic>`).
- Review `git status` and `git diff` before staging; never run `git add .` blindly.
- Never commit `.env`, `.env.*` (except `.env.example` / `.env.test.example`), credentials, API keys, local databases, `node_modules/`, `dist/`, or Playwright artifacts.
- Every commit message must follow **Conventional Commits**:
  - `feat(pos): implement order creation`
  - `fix(auth): correct token validation`
  - `test(inventory): add stock validation tests`
  - `docs(api): update order endpoint documentation`
  - `refactor(menu): simplify menu service`

Enable local Git hooks (runs branch, staged file, and commit message guards automatically):

```bash
npm run hooks:install
```

## 3. Safe Remote Push & Pull Request Rules

- Use `npm run git:push` to run `format:check`, `lint`, `build:frontend`, and `test:e2e`, then push the current feature branch to `origin` without `--force`.
- Never force-push, rewrite remote history, bypass branch protection, or delete remote branches automatically.
- Use `npm run pr:prepare` to prepare a Pull Request using `.github/PULL_REQUEST_TEMPLATE.md` (creates a PR if `gh` CLI is authenticated, or outputs the compare URL and PR details without auto-merging).
- Pull requests require independent approval and passing CI checks before merging.

## 4. Playwright E2E Testing

Playwright configuration lives in `frontend/playwright.config.js` with tests under `frontend/e2e/`:

- `auth/`, `dashboard/`, `restaurant-onboarding/`, `pos/`, `orders/`, `inventory/`, `menu/`, `reports/`, `settings/`
- `fixtures/`, `helpers/`, `pages/`, `smoke/`

Configured projects:

- `chromium-desktop` (`Desktop Chrome`)
- `chromium-tablet` (`iPad Mini` on Chromium)
- `chromium-mobile` (`Pixel 5`)
- `firefox-desktop` (`Desktop Firefox`)
- `webkit-desktop` (`Desktop Safari`)

Failure diagnostics:

- Screenshots on failure (`only-on-failure`)
- Traces on failure (`retain-on-failure`)
- Videos on failure (`retain-on-failure`)
- HTML report at `frontend/playwright-report/`

Commands:

- `npm run test:e2e` — Run Chromium Desktop, Tablet, and Mobile suites
- `npm run test:e2e:all` — Run all configured browser projects (requires Firefox & WebKit binaries)
- `npm --prefix frontend run test:e2e:report` — Open HTML report

## 5. Isolated PostgreSQL Test Database

- Never run E2E or automated DB tests against production or development data.
- Configure `TEST_DATABASE_URL` pointing to an isolated database ending with `_test` (e.g., `jamva_test`, see `backend/.env.test.example`).
- `scripts/verify-test-db.mjs` and `backend/prisma/seed.test.js` enforce that target DB names end with `_test` or equal `jamva_test`.

## 6. CI/CD Pipeline

`.github/workflows/ci.yml` runs on all pull requests to `main`/`develop` and on pushes/merges to `main`/`develop`:

- Starts a PostgreSQL 15 test service (`jamva_test`)
- Validates & generates Prisma client, applies migrations (when present), and runs test seeding
- Runs Prettier, ESLint, frontend production build, and Playwright E2E tests
- Uploads Playwright HTML reports and failure artifacts
- Does **not** perform automatic production deployment
