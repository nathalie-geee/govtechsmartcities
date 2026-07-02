---
name: External database shared by dev and prod
description: This project's Postgres is an external DB (single global DATABASE_URL secret) shared by development and production; publish does NOT migrate it.
---

# External DATABASE_URL is shared across dev and prod

The Postgres database is external (not Replit-managed). `DATABASE_URL` (and the
`PG*` vars) are global secrets, so the **development environment and the published
production deployment connect to the same database**. A registration submitted on
the live site is immediately visible to a `psql "$DATABASE_URL"` query in the dev
workspace, and vice-versa.

## Consequences (sharp edges)
- **`drizzle-kit push` in dev writes directly to production schema.** There is no
  separate prod DB to migrate. Treat every dev push as a production migration.
- **Replit's publish-time schema diff/migration does NOT apply here** — that flow
  only manages Replit-managed Postgres. New tables (e.g. `user_sessions` for the
  session store) must be created via `pnpm --filter @workspace/db run push`; they
  will NOT be auto-created on publish.
- **Deleting "test" rows in dev deletes real production rows.** Scope cleanup
  deletes tightly (specific test emails), never blanket `DELETE FROM`.

**Why:** debugging "admin shows no data" wasted time partly because dev and prod
looked like separate databases but are the same one; the real bugs were the
in-memory session store (fixed) and simply having no real submissions yet.

**How to apply:** when the user reports prod data issues, query `$DATABASE_URL`
directly from the dev shell — it IS the prod data. When adding infra tables, push
the schema explicitly; do not assume publish creates them.
