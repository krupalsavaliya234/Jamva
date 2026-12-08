# CI/CD Workflow

GitHub Actions automates quality verification, testing, and E2E validation in `.github/workflows/ci.yml`.

## Triggers

- **Pull Requests** targeting `main` or `develop`
- **Pushes / Merges** to `main` or `develop`

## Pipeline Stages

1. Start isolated PostgreSQL 15 service container (`jamva_test`).
2. Install root, backend, and frontend dependencies via `npm ci`.
3. Verify isolated test database guard (`node scripts/verify-test-db.mjs`).
4. Run `npm run format:check` and `npm run lint`.
5. Run `npm run audit:check` (high+ vulnerability check).
6. Validate/generate Prisma schema, run `prisma migrate deploy` (when migrations exist), and run `npm --prefix backend run prisma:seed:test`.
7. Run frontend Vitest tests (`npm run test:frontend`), backend Vitest unit tests (`npm run test:backend`), and PostgreSQL integration tests (`npm run test:integration`).
8. Build frontend (`npm run build:frontend`).
9. Install Playwright Chromium and run E2E tests (`npm run test:e2e`).
10. Upload `frontend/playwright-report/` (always) and `frontend/test-results/` (on failure).

## Deployment Policy

Automatic production deployment is intentionally **not** configured. Releases to production require explicit authorization and separate release approval.
