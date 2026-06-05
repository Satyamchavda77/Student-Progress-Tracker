# StudentOS Lite

A modern study productivity web app for JEE/NEET/competitive exam aspirants to track study sessions, mock test performance, and weak topics.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/student-os run dev` — run the frontend (port 20935)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (auto-provisioned)
- Required env: `CLERK_SECRET_KEY`, `CLERK_PUBLISHABLE_KEY`, `VITE_CLERK_PUBLISHABLE_KEY` — auto-provisioned by Replit

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + shadcn/ui + Recharts + Framer Motion
- Auth: Clerk (email/password + Google Sign In via Replit-managed tenant)
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- OpenAPI spec: `lib/api-spec/openapi.yaml`
- DB schema: `lib/db/src/schema/` (studySessions, mockTests, weakTopics)
- API routes: `artifacts/api-server/src/routes/`
- Frontend pages: `artifacts/student-os/src/pages/`
- Generated hooks: `lib/api-client-react/src/generated/`
- Generated Zod schemas: `lib/api-zod/src/generated/`

## Architecture decisions

- Clerk for auth (Replit-managed) — supports email/password + Google OAuth out of the box; no manual key management needed
- All data is scoped to `userId` from Clerk's JWT session — every DB query filters by userId
- OpenAPI-first: spec drives codegen of both React Query hooks (frontend) and Zod validators (backend)
- Analytics are computed server-side from raw session/test data — no separate analytics tables
- Streak is calculated by checking consecutive days backwards from today in study sessions

## Product

Users can:
- Sign up / log in with email+password or Google
- Track study sessions (subject, topic, duration, date) with edit/delete/filter/search
- Track mock tests (name, marks, total, date) with score % auto-calculated and line chart of performance
- Manage weak topics (subject, topic, mark as revised, filter by status)
- View dashboard stats: total study hours, current streak, total mock tests, pending weak topics
- View analytics charts: weekly/monthly study hours, mock score trend, subject distribution
- Toggle dark/light mode (persisted in localStorage)
- View and manage their profile

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After any OpenAPI spec change, run codegen before using updated types
- Clerk development keys have strict usage limits — switch to production keys when deploying
- DB schema changes: run `pnpm --filter @workspace/db run push` in dev; Replit Publish handles production migration automatically

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See the `clerk-auth` skill for auth customization (login providers, branding, troubleshooting)
