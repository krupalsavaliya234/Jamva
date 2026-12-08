# Code Review Guidelines

All changes targeting `develop` or `main` must go through a Pull Request using `.github/PULL_REQUEST_TEMPLATE.md`.

## Reviewer Checklist

- **Scope**: Changes match the approved task/specification with no unrelated edits or invented features.
- **Architecture**: Respects monorepo boundaries (`frontend/`, `backend/`, `docs/`, `infrastructure/`).
- **Database & Security**:
  - Uses PostgreSQL + Prisma (never MongoDB/Mongoose).
  - No hardcoded secrets, `.env` values, or customer data.
  - Database queries respect multi-tenant restaurant isolation once domain models exist.
- **Quality & Tests**:
  - Prettier and ESLint pass cleanly.
  - Meaningful unit, integration, and/or E2E tests cover the change (no empty placeholder assertions).
  - Affected documentation (`docs/`, `README.md`) is updated.

## Merge Rules

- Require verified local quality, unit/integration, build, and Playwright E2E check results in the PR description (no GitHub Actions/CI pipelines are used).
- Require independent human approval (`CODEOWNERS` defined in `.github/CODEOWNERS`).
- Never bypass branch protection or auto-merge without approval.
