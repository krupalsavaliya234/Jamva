# Branching Strategy

**JAMVA – Restaurant OS** follows a structured multi-branch Git strategy to isolate production, integration, and active development work.

## Long-Lived Branches

- **`main`**: Production-ready, stable code only. Updated only via reviewed Pull Requests from `release/*` or `hotfix/*` (or approved `develop` promotions) after passing all local verification checks.
- **`develop`**: Integration branch where completed `feature/*` and `bugfix/*` branches are merged via Pull Request after passing local verification checks and review.

## Short-Lived Branches

- **`feature/<topic>`**: New approved modules or enhancements (branched from `develop`, merged into `develop`).
- **`bugfix/<topic>`**: Non-critical defect fixes (branched from `develop`, merged into `develop`).
- **`hotfix/<topic>`**: Critical production fixes (branched from `main`, merged back into both `main` and `develop`).
- **`release/<version>`**: Release stabilization, version bumps, and changelog updates (branched from `develop`, merged into `main` and `develop`).

## Branch Safety Rules

- Never delete existing long-lived branches or rewrite shared commit history.
- Never force-push (`git push --force`) to any shared branch.
- Direct commits and direct pushes to `main` and `develop` are blocked locally by `.husky/` guards and `scripts/git-guard.mjs`.
