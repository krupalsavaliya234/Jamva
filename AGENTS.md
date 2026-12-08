# AGENTS.md — JAMVA Restaurant OS

Mandatory engineering, architectural, security, and workflow instructions for AI agents and contributors working in the **JAMVA – Restaurant OS** repository.

---

## 1. Project Identity

- **Product**: **JAMVA**
- **Descriptor**: **Restaurant OS**
- **Domain**: Multi-tenant SaaS platform for restaurant operations.
- **Goal**: Deliver a scalable, secure, maintainable, multi-tenant restaurant management platform.

---

## 2. Technology Stack

All implementation must strictly adhere to the approved stack:

- **Frontend**: React.js, Vite, JavaScript (`frontend/`)
- **Styling & UI**: Tailwind CSS and `shadcn/ui` _(Tailwind CSS is configured in `frontend/tailwind.config.js`; initialize `shadcn/ui` only when approved UI feature work begins)_
- **Backend**: Node.js, Express.js, JavaScript (`backend/`)
- **Database**: PostgreSQL
- **ORM**: Prisma (`backend/prisma/schema.prisma`)
- **Supporting Cache / Queues**: Redis is a potential supporting technology, not currently installed or configured in `backend/package.json`. Do not add Redis dependencies unless explicitly justified and approved.
- **Prohibited Stack**: **Never** install, configure, or use MongoDB or Mongoose.

Use the existing installed dependencies, scripts, and configurations in `package.json`, `frontend/package.json`, and `backend/package.json`. Do not independently alter the technology stack.

---

## 3. Product Architecture

- **Multi-Tenant SaaS Model**:
  - Super Admin platform control
  - Restaurant tenants and branches
  - Users, roles, and granular permissions (RBAC)
- **Data Isolation**: Every tenant-scoped database query and API handler must enforce tenant isolation. Explicitly designated system-level endpoints may operate outside tenant context, subject to appropriate authorization and security controls.
- **Security & Compliance**: Secure authentication, authorization, and audit logging for important operations.
- **Modularity**: Keep backend routes/services/middleware and frontend pages/components/hooks/services cleanly modularized.
- **Scope Discipline**: Do not assume any planned module (POS, KOT, inventory, menu, billing, reports, onboarding) is approved for implementation until its specification and architecture docs are approved.

---

## 4. Language & Internationalization (`i18n`)

JAMVA must support:

- **English** (`en`)
- **Gujarati** (`gu`)

Rules:

- Design internationalization into features from the start (not yet wired in the foundational shell).
- Store user-facing copy in centralized translation resources; avoid hardcoding user-facing strings in components or API responses intended for display.
- Support persisting and applying each user's preferred language throughout the UI.

---

## 5. Brand & UI Requirements

- **Logo Usage**:
  - Use the standalone **`J`** emblem in compact spaces (favicons, collapsed sidebars, mobile headers).
  - Use the full **`JAMVA Restaurant OS`** lockup where space permits.
- **Color Direction**: Follow the established **purple/indigo, white, navy, and warm orange** palette.
- **Themes & Responsiveness**:
  - Maintain a clean, premium, consistent SaaS interface.
  - Support both **light** and **dark** themes (configure `darkMode` in Tailwind when UI theming work is approved).
  - Build responsive interfaces across **desktop, tablet, and mobile** viewports.
  - Dedicated workflows such as **POS** and **Kitchen (KOT)** displays may use specialized task-focused layouts.
- **Brand Protection**: Do not redesign the brand, logo direction, or color palette without explicit approval. Check `design-references/` for approved visual assets as they are added.

---

## 6. Mandatory Engineering Workflow

Follow this sequence for every task:

1. **Read Documentation**: Read `AGENTS.md` and relevant files in `README.md`, `docs/ENGINEERING_WORKFLOW.md`, and `docs/engineering/` (including `docs/engineering/CODE_REVIEW_GUIDELINES.md`, `docs/engineering/RELEASE_MANAGEMENT.md`, and `docs/engineering/DEFINITION_OF_DONE.md`).
2. **Inspect Codebase**: Inspect existing files, configurations, and Git state before editing anything.
3. **Analyze Requirements**: Understand requirements and identify upstream/downstream dependencies.
4. **Assess Impact**: Identify affected modules, files, APIs, database schemas, tests, and documentation.
5. **Plan**: Prepare a concise implementation plan before making changes.
6. **Confirm Major Changes**: Ask for approval before major architectural decisions, destructive operations (including destructive DB commands), scope changes, or unapproved feature development.
7. **Implement Approved Scope**: Implement only what was approved—no unrequested features or speculative abstractions.
8. **Verify Locally**: Run relevant local formatting, linting, unit, integration, DB, build, and Playwright E2E checks.
9. **Review Diff**: Inspect the complete `git diff` for regressions, security flaws, secrets, or unintended modifications.
10. **Update Documentation**: Update all affected Markdown documentation to match actual behavior.
11. **Commit Conventionally**: Stage only task-related files (never blind `git add .`) and commit on the appropriate `feature/*` or `bugfix/*` branch using Conventional Commits (`docs/engineering/GIT_WORKFLOW.md`) after satisfying `docs/engineering/DEFINITION_OF_DONE.md`.
12. **Push & PR Safely When Authorized**: Push only after required checks pass and in accordance with branch/push authorization rules (`docs/engineering/AUTO_COMMIT_PUSH.md`, `docs/engineering/CODE_REVIEW_GUIDELINES.md`, `docs/engineering/RELEASE_MANAGEMENT.md`).

**Verification Integrity**: Never claim a task is complete without directly observed verification output.

---

## 7. Documentation-First Development

- Markdown documentation under `docs/` and `README.md` is the repository's source of truth.
- **No business feature implementation** may begin until its requirements and relevant architecture documentation are prepared and approved.
- Keep documentation synchronized with implemented code, scripts, and schemas.
- Never silently alter approved requirements.

---

## 8. Testing and Quality

Use the existing local tooling (`ESLint`, `Prettier`, `Husky`, `lint-staged`, `commitlint`, `Vitest`, `React Testing Library`, `Supertest`, `Playwright`):

- **Formatting & Linting**: `npm run format:check`, `npm run lint`
- **Frontend Unit & Component Tests**: `npm run test:frontend`
- **Backend Unit & API Tests**: `npm run test:backend`
- **Frontend Production Build**: `npm run build:frontend`
- **Playwright E2E Tests**: `npm run test:e2e` (Desktop, Tablet, Mobile Chromium; full browser matrix via `npm run test:e2e:all`; reports in `frontend/playwright-report/`, failure artifacts in `frontend/test-results/`)
- **Combined Local Verification (`npm run verify:all`)**: Currently runs `format:check`, `lint`, `test` (frontend and backend unit tests), `build:frontend`, and `test:e2e`. It does **not** automatically include `npm run test:integration` or `npm run audit:check`.
- **PostgreSQL Integration Tests (`npm run test:integration`)**: Must be run explicitly when database integration changes are in scope. Requires a valid `TEST_DATABASE_URL` targeting an isolated `*_test` database (such as `jamva_test`); never run against production.
- **Dependency & Security Audit (`npm run audit:check`)**: Must be run explicitly when dependency or security changes are in scope. Known current status (do not suppress or ignore): `npm run audit:check` currently exits non-zero, reporting 5 advisories in `frontend` (`react-router-dom@6.28.0` high, plus `vitest`/`tinypool` devDependencies) and 9 advisories in `backend` devDependencies (`vitest`, `prisma` CLI, `nodemon`, `tinypool`).

Rules:

- Verify responsive behavior, security checks, and regression coverage relevant to your change.
- Do not write empty placeholder tests that pass without verifying real behavior.
- **Never report skipped tests as passed**—state exact passed, failed, and skipped counts and reasons (for example, when `test:integration` is skipped because `TEST_DATABASE_URL` is unset).

See `docs/engineering/TESTING_STRATEGY.md`, `docs/engineering/E2E_TESTING.md`, and `docs/engineering/DEFINITION_OF_DONE.md`.

---

## 9. Strict Git and Local-Only Verification Policy

- **Branch Strategy** (`docs/engineering/BRANCHING_STRATEGY.md`):
  - `main`: Production-ready code only
  - `develop`: Integration branch
  - `feature/*`, `bugfix/*`, `hotfix/*`, `release/*`: Scoped working branches
- **Protected Branch Rules**:
  - Never develop, commit, or push directly to `main` or `develop`.
  - Never force-push (`--force`), rewrite shared history, or delete existing branches.
  - Never overwrite or discard uncommitted user changes without explicit permission.
- **Secrets & Artifacts**:
  - Never commit `.env`, `.env.*` (except `.env.example` and `.env.test.example`), passwords, API keys, credentials, local databases, `node_modules/`, `dist/`, or Playwright artifacts.
  - Never invent Git remotes or authentication credentials.
- **Git Hooks**: Husky (`.husky/pre-commit`, `.husky/commit-msg`, `.husky/pre-push` via `core.hooksPath=.husky/_` configured by `package.json` `"prepare": "husky"`) is the active Git hook mechanism. `.githooks/` is a legacy directory not currently referenced by Git config or `package.json` (do not delete `.githooks/` without explicit approval).
- **No CI/CD Policy**:
  - **JAMVA explicitly does not use GitHub Actions, CI/CD pipelines, or automated deployment.**
  - Do **not** create or restore `.github/workflows/`, CI/CD configurations, or automated deployment pipelines.
  - All verification must execute locally via npm scripts (`npm run verify:all`, `npm run test:integration`, `npm run audit:check`, `npm run git:push`).

---

## 10. Security Rules

- Validate and sanitize all external inputs (request params, query strings, bodies, headers, file uploads).
- Implement secure authentication, password hashing, session/token handling, and role-based authorization.
- Every tenant-scoped database query and API handler must enforce tenant isolation. Explicitly designated system-level endpoints may operate outside tenant context, subject to appropriate authorization and security controls.
- Store secrets exclusively in environment variables (`.env`, excluded from Git) and document keys in `.env.example`.
- Never expose credentials, tokens, stack traces (in production), or sensitive customer/tenant data in logs or API responses.

---

## 11. Agent Behavior

- Do not guess or make assumptions when requirements are ambiguous—ask one focused clarification question.
- Do not add unnecessary dependencies or over-engineer solutions.
- Do not refactor unrelated working code.
- Explain important architectural decisions, risks, and trade-offs clearly.
- Write clean, readable, maintainable, testable code.
- Treat all existing user files and uncommitted changes as protected.
