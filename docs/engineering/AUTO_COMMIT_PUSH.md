# Automated Commit, Push & PR Workflow

This guide documents the automated commit, push, and Pull Request helpers in JAMVA.

## Automated Commit Checks

When `git commit` runs, `.husky/pre-commit` and `.husky/commit-msg` execute:

1. `node scripts/git-guard.mjs check-branch` — Blocks commits on `main`, `master`, or `develop`.
2. `node scripts/git-guard.mjs check-staged` — Rejects `.env`, secrets, private keys, `node_modules/`, `dist/`, `playwright-report/`, and local `.db`/`.sqlite` files.
3. `npx lint-staged` — Runs package-scoped ESLint + Prettier checks on staged files.
4. `commitlint` + `git-guard check-commit-msg` — Enforces Conventional Commit format:
   - `feat(pos): implement order creation`
   - `fix(auth): fix token validation`
   - `test(inventory): add inventory tests`
   - `docs(api): update API documentation`

## Automated Feature Branch Push (`npm run git:push`)

`scripts/safe-push.mjs` automates pushing completed feature or bugfix branches:

1. Verifies the current branch is not `main`, `master`, or `develop`.
2. Verifies the working tree is clean.
3. Verifies remote `origin` is configured.
4. Runs `format:check`, `lint`, `test`, `build:frontend`, and `test:e2e`.
5. Pushes the current branch to `origin` without `--force`.

If any check fails, the push is aborted. Authentication failures are reported directly without storing or inventing credentials.

## Pull Request Preparation (`npm run pr:prepare`)

`scripts/prepare-pr.mjs` uses `.github/PULL_REQUEST_TEMPLATE.md`:

- If GitHub CLI (`gh`) is installed and authenticated, it prepares a PR against `main` (or target base) without auto-merging.
- If `gh` is unavailable, it outputs the PR title, commit summary, and GitHub compare URL for manual submission.
- Pull requests are **never** automatically merged; independent human approval and verified local test results are mandatory.
