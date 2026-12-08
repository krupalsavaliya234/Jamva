# Git Workflow

This document defines the daily Git workflow for **JAMVA – Restaurant OS**.

## Core Rules

1. Never develop, commit, or push directly on `main` or `develop`.
2. Inspect `git status` and `git diff` before staging any changes.
3. Never run `git add .` blindly without reviewing changed files.
4. Never commit `.env`, `.env.*` (except `.env.example` and `.env.test.example`), passwords, API keys, credentials, local databases, `node_modules/`, `dist/`, or Playwright artifacts.
5. Every commit must follow **Conventional Commits** (`commitlint` + Husky `commit-msg` hook).

## Standard Task Sequence

1. Sync local base branch (`develop` or `main` per task scope).
2. Create an appropriate branch (`feature/<name>`, `bugfix/<name>`, `hotfix/<name>`, `release/<version>`).
3. Implement only approved requirements.
4. Update affected Markdown documentation.
5. Run formatting and lint checks (`npm run format:check`, `npm run lint`).
6. Run frontend and backend unit/integration tests (`npm test`, `npm run test:integration`).
7. Run build checks (`npm run build:frontend`).
8. Run relevant Playwright E2E tests (`npm run test:e2e`, or run everything via `npm run verify:all`).
9. Review full `git diff` and stage only task-related files.
10. Commit with a Conventional Commit message.

> Note: JAMVA executes all checks locally via npm scripts and the Antigravity workflow (no GitHub Actions or CI/CD pipelines are used).

## Local Enforcement

Husky hooks under `.husky/` enforce branch protection, staged-file checks, `lint-staged`, and `commitlint` automatically after running `npm install` (or `npm run hooks:install`).
