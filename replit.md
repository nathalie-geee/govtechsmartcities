# [Project name]

_Replace the heading above with the project's name, and this line with one sentence describing what this app does for users._

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- Web app: `artifacts/govtech-sf-2026` (React + Vite). Public pages in `src/pages/`, admin portal in `src/pages/admin/`.
- API: `artifacts/api-server` (Express 5). Routes in `src/routes/` (mounted via `routes/index.ts`); shared helpers in `src/lib/` (`csv.ts`, `objectStorage.ts`, `objectAcl.ts`).
- DB schema (source of truth): `lib/db/src/schema/*.ts` (Drizzle). Push with `pnpm --filter @workspace/db run push`.
- Object storage: sponsor uploads live in the Replit App Storage bucket under `sponsor-uploads/<company-slug>/<kind>-<timestamp>-<filename>` (kind = `logo` | `brand-guidelines`), in the private dir. Admins download via `GET /api/admin/sponsor-file?path=/objects/...`.

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- **The Postgres DB is external and shared by dev AND prod** (single global `DATABASE_URL` secret). `drizzle-kit push` in dev writes directly to production schema, and Replit's publish flow does NOT migrate it — new tables (e.g. the `user_sessions` session store) must be pushed manually. Query `$DATABASE_URL` from the dev shell to inspect live prod data. Scope any cleanup `DELETE`s tightly.
- **Admin sessions are stored in Postgres** (`connect-pg-simple` → `user_sessions` table), not in memory — required so admin login survives production restarts/redeploys. Do not switch back to the default MemoryStore.
- **Sponsor file uploads use a presigned-URL flow** (`POST /api/storage/sponsor-uploads/request-url` → client PUTs bytes directly to GCS → path saved on the sponsorship row). The request-url endpoint is public and hardened with per-IP rate limiting + declared size (15MB)/extension checks, but GCS signing here cannot cap the *actual* PUT byte size — the size limit is only enforced on the client-declared value. Uploads happen before the DB insert, so abandoned submissions can leave orphaned objects (no cleanup job exists yet).
- **CSV exports are column-complete by construction**: both export routes derive headers from `getTableColumns(...)` + the shared `toCsv()` helper, so adding a DB column automatically includes it in the export.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
