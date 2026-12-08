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
- `npm run hooks:install` — Enable local `.githooks/` Git guards
- `npm run git:push` — Run quality/E2E checks and safely push current feature branch
- `npm run pr:prepare` — Prepare Pull Request details using `.github/PULL_REQUEST_TEMPLATE.md`

From `backend/`:

- `npm run prisma:validate` — Validate `prisma/schema.prisma`
- `npm run prisma:migrate:dev` — Run Prisma migrations against PostgreSQL
- `npm run prisma:migrate:deploy` — Apply Prisma migrations in CI/test environments
- `npm run prisma:seed:test` — Verify & seed isolated `*_test` database
- `npm run prisma:studio` — Open Prisma Studio

## Engineering Workflow & Testing

See [docs/ENGINEERING_WORKFLOW.md](docs/ENGINEERING_WORKFLOW.md) for the mandatory Git commit, safe feature-branch push, Pull Request, Playwright E2E, isolated PostgreSQL test database, and GitHub Actions CI workflow rules.
