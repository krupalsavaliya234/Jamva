# Definition of Done (DoD)

A development task in **JAMVA – Restaurant OS** is considered **Done** only when all items below are satisfied:

- [ ] Implemented on a dedicated `feature/*` or `bugfix/*` branch (never directly on `main` or `develop`).
- [ ] Matches approved specifications without unrequested features or placeholder logic.
- [ ] Database changes use PostgreSQL + Prisma migrations (never MongoDB/Mongoose).
- [ ] No secrets, `.env` files, credentials, or build artifacts staged or committed.
- [ ] `npm run format:check` and `npm run lint` pass with zero errors.
- [ ] Relevant frontend tests (`npm run test:frontend`), backend unit tests (`npm run test:backend`), and PostgreSQL integration tests (`npm run test:integration`) pass.
- [ ] Frontend build (`npm run build:frontend`) passes.
- [ ] Relevant Playwright E2E tests (`npm run test:e2e`) pass.
- [ ] Affected Markdown documentation (`README.md`, `docs/engineering/*`, etc.) is updated.
- [ ] Complete `git diff` reviewed and committed using a valid Conventional Commit message.
- [ ] Feature branch pushed safely (`npm run git:push`) and Pull Request prepared (`npm run pr:prepare`) for independent review.
