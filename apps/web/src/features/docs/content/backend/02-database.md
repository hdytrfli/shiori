---
description: Tables, relational queries, migrations, and the idempotent seed.
---

# Database

The API uses libSQL through Drizzle ORM. The schema is in `apps/api/src/db/schema.ts` and the client is created in `apps/api/src/db/client.ts`.

## Tables

| Table            | Purpose                                          |
| ---------------- | ------------------------------------------------ |
| `users`          | Accounts, roles, and password hashes             |
| `refresh_tokens` | Hashed refresh tokens with expiry and revocation |
| `books`          | Catalog records and timestamps                   |
| `settings`       | One row per setting key, including seed markers  |
| `shortcuts`      | Sidebar shortcuts                                |
| `logs`           | Activity entries written by event hooks          |

## Repositories

Repositories receive the database in the constructor and use the relational query API when possible:

```ts
const row = await this.db.query.books.findFirst({
  where: eq(books.id, id),
})
if (!row) return null
return toBook(row)
```

- Use `$count` for pagination totals.
- Keep filtering, sorting, and pagination inside the repository.
- Map rows to shared types exactly once, at the repository edge.
- Use transactions when a change spans more than one table.

## Migrations

```bash
pnpm --filter @shiori/api db:generate
pnpm --filter @shiori/api db:migrate
```

- `db:generate` writes SQL into `apps/api/drizzle`.
- `db:migrate` applies pending files.
- `db:push` is for quick local schema syncs, not production.
- The Docker entrypoint runs `db:migrate` before starting the API.

## Seed

`src/db/seed.ts` inserts sample books and default shortcuts once. It checks marker rows (`books_seeded`, `shortcuts_seeded`) in `settings`, so restarting never duplicates data.
