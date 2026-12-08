# JAMVA – Restaurant OS

Monorepo foundation for **JAMVA – Restaurant OS**, built with React + Vite + Tailwind CSS on the frontend and Node.js + Express + Prisma + PostgreSQL on the backend.

## Project Structure

```text
Jamva/
├── frontend/            # React + Vite + Tailwind CSS client
├── backend/             # Node.js + Express + Prisma API server
├── docs/                # Project documentation
├── design-references/   # UI/UX and design references
├── infrastructure/      # Deployment and infrastructure configs
├── .gitignore
├── .prettierrc
├── .prettierignore
├── package.json         # Root convenience scripts
└── README.md
```

## Prerequisites

- **Node.js** `v20+`
- **npm** `v9+`
- **PostgreSQL** `15+` (running locally or accessible via connection string)

## Environment Setup

1. Create environment files from the provided examples:

   - Copy `backend/.env.example` to `backend/.env`
   - Copy `frontend/.env.example` to `frontend/.env`

2. Update `backend/.env` with your PostgreSQL connection string:

   ```env
   NODE_ENV=development
   PORT=5000
   CORS_ORIGIN=http://localhost:5173
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/jamva?schema=public"
   ```

3. Ensure the target PostgreSQL database (for example, `jamva`) exists before running Prisma migrations.

## Installation

Install dependencies for both packages:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Generate the Prisma Client in `backend/`:

```bash
cd backend
npm run prisma:generate
```

## Running the Application

Start the backend server (default `http://localhost:5000`):

```bash
npm run dev:backend
```

Start the frontend dev server (default `http://localhost:5173`):

```bash
npm run dev:frontend
```

Verify backend health endpoint:

```bash
curl http://localhost:5000/api/health
```

## Available Scripts

From the repository root:

- `npm run dev:backend` — Start Express server with `nodemon`
- `npm run start:backend` — Start Express server with `node`
- `npm run dev:frontend` — Start Vite development server
- `npm run build:frontend` — Build frontend for production
- `npm run lint` — Run ESLint across `frontend/` and `backend/`
- `npm run format` — Format code with Prettier across `frontend/` and `backend/`
- `npm run format:check` — Check Prettier formatting across `frontend/` and `backend/`
- `npm run prisma:generate` — Generate Prisma Client in `backend/`
- `npm run test:e2e` — Run Playwright E2E tests (Chromium Desktop, Tablet, Mobile)
- `npm run test:e2e:all` — Run all Playwright browser projects
- `npm run verify:all` — Run all local quality, unit, build, and Playwright E2E checks
- `npm run test` — Run frontend and backend unit tests (`Vitest`)
- `npm run test:frontend` — Run frontend component tests (`Vitest` + React Testing Library)
- `npm run test:backend` — Run backend unit/API tests (`Vitest` + Supertest)
- `npm run test:integration` — Run isolated PostgreSQL integration tests (`TEST_DATABASE_URL`)
- `npm run audit:check` — Run high-severity dependency security audit across packages
- `npm run hooks:install` — Install Husky Git hooks (`.husky/`)
- `npm run git:push` — Run quality/test/E2E checks and safely push current feature branch
- `npm run pr:prepare` — Prepare Pull Request details using `.github/PULL_REQUEST_TEMPLATE.md`

From `backend/`:

- `npm run prisma:validate` — Validate `prisma/schema.prisma`
- `npm run prisma:migrate:dev` — Run Prisma migrations against PostgreSQL
- `npm run prisma:migrate:deploy` — Apply Prisma migrations in non-interactive test environments
- `npm run prisma:seed:test` — Verify & seed isolated `*_test` database
- `npm run prisma:studio` — Open Prisma Studio

## Engineering Workflow & Testing

JAMVA runs all quality, unit, PostgreSQL integration, build, and Playwright E2E checks **locally** via npm scripts and the Antigravity workflow (no GitHub Actions or CI/CD pipelines are used).

See [docs/ENGINEERING_WORKFLOW.md](docs/ENGINEERING_WORKFLOW.md) and the engineering documentation under `docs/engineering/`:

- [Git Workflow](docs/engineering/GIT_WORKFLOW.md)
- [Branching Strategy](docs/engineering/BRANCHING_STRATEGY.md)
- [Auto Commit, Push & PR](docs/engineering/AUTO_COMMIT_PUSH.md)
- [Code Review Guidelines](docs/engineering/CODE_REVIEW_GUIDELINES.md)
- [Testing Strategy](docs/engineering/TESTING_STRATEGY.md)
- [E2E Testing & Future Scenarios](docs/engineering/E2E_TESTING.md)
- [Release Management](docs/engineering/RELEASE_MANAGEMENT.md)
- [Definition of Done](docs/engineering/DEFINITION_OF_DONE.md)
