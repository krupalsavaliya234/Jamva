# Testing Strategy

JAMVA uses a three-layer testing pyramid across Frontend, Backend, and End-to-End workflows.

## 1. Frontend Unit & Component Tests

- **Stack**: Vitest + React Testing Library + `@testing-library/user-event` + `jsdom`
- **Location**: `frontend/src/**/*.test.{js,jsx}` (setup in `frontend/src/test/setup.js`)
- **Command**: `npm run test:frontend`
- **Focus**: Component rendering, routing behavior, user interactions, and API client error/success handling.

## 2. Backend Unit & API Tests

- **Stack**: Vitest + Supertest
- **Location**: `backend/tests/unit/**/*.test.js`
- **Command**: `npm run test:backend`
- **Focus**: Express middleware, centralized error handling, route validation, and service logic.

## 3. PostgreSQL Integration Tests

- **Stack**: Vitest + Supertest + Prisma Client against an isolated `*_test` database (`jamva_test`)
- **Location**: `backend/tests/integration/**/*.test.js`
- **Command**: `npm run test:integration` (requires `TEST_DATABASE_URL` pointing to an isolated `*_test` DB)
- **Safety**: `scripts/verify-test-db.mjs`, `backend/prisma/seed.test.js`, and integration tests explicitly refuse any database name that does not end with `_test` or equal `jamva_test`.

## 4. End-to-End Tests

- **Stack**: Playwright (`frontend/playwright.config.js`)
- **Command**: `npm run test:e2e`
- **Focus**: Full browser journeys across Desktop, Tablet, and Mobile viewports. See `docs/engineering/E2E_TESTING.md`.
