---
name: Session store under esbuild bundling
description: Why connect-pg-simple's createTableIfMissing fails in this repo and how sessions must persist.
---

# Persistent sessions with connect-pg-simple + esbuild

express-session's default MemoryStore is not production-safe: sessions are lost on
restart/redeploy and across instances, so authenticated admin fetches 401 and pages
silently render empty. The API server must use a persistent store backed by Postgres.

## The trap
`connect-pg-simple`'s `createTableIfMissing: true` reads a `table.sql` file at runtime
relative to the module. The api-server is bundled by esbuild into a single
`dist/index.mjs`, so that file is absent → `ENOENT ... dist/table.sql`, the session
table is never created, and login "succeeds" (200) but the session never persists.

## The rule
Do NOT rely on `createTableIfMissing` in a bundled server. Define the session table
in the Drizzle schema (`lib/db/src/schema/sessions.ts`, table `user_sessions`:
`sid` varchar PK, `sess` json, `expire` timestamp(6), index on `expire`) so it is
created by `drizzle-kit push` in dev and by the publish migration flow in prod.
Point `connect-pg-simple` at it with `{ pool, tableName: "user_sessions" }` only.

**Why:** the Drizzle schema is the single source of truth for both dev and prod DB
state; anything created only at runtime (or only via a bundled asset) will be missing
in production.
