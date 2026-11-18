---
description: Local and container database workflows, seeding, and backups.
---

# Database operations

## Local

```bash
pnpm --filter @shiori/api db:push
pnpm --filter @shiori/api db:generate
pnpm --filter @shiori/api db:migrate
```

- `db:push` syncs the schema directly; use it only for local experiments.
- `db:generate` writes a new SQL migration from `schema.ts`.
- `db:migrate` applies pending migrations.
- Drizzle reads the same env schema, so `DATABASE_URL` must be exported.

## Seeding

The seed script inserts sample books, default shortcuts, and default settings once. Marker rows in `settings` (`books_seeded`, `shortcuts_seeded`) make it idempotent.

Run it explicitly against the target database; the API does not seed on boot.

## Docker

```text
./shiori/data:/app/data
DATABASE_URL=file:/app/data/shiori.db
```

- The SQLite file lives on a bind mount, so it survives image rebuilds.
- The container runs `db:migrate` before the API starts.
- Back up the `data` folder before schema changes that drop columns.

## Remote libSQL

Set `DATABASE_URL` and `DATABASE_AUTH_TOKEN` to the remote database. Keep the local file URL out of production env files.
