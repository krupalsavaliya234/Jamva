# Release Management

This document outlines how validated code moves from `develop` to `main` in JAMVA.

## Release Process

1. Create a `release/<semver>` branch from `develop` (e.g., `release/0.1.0`).
2. Verify all local quality and test checks pass (`npm run verify:all`, `npm run test:integration`, and `npm run audit:check`).
3. Update release notes / `README.md` / changelogs if needed.
4. Open a Pull Request from `release/<semver>` into `main` using `.github/PULL_REQUEST_TEMPLATE.md`.
5. Obtain independent human approval and confirm verified local test results before merging.
6. Tag the release commit on `main` (`v<semver>`) and merge back into `develop` to keep branches aligned.

## Hotfix Process

1. Branch `hotfix/<issue>` from `main`.
2. Implement the fix with regression tests.
3. Open PRs to merge into `main` and `develop` after passing local checks and independent review.
