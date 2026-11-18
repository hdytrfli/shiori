---
description: Zod schemas at the request boundary and validated startup configuration.
---

# Validation

## Request schemas

Every module owns a `*.schema.ts` file with the schemas used by its routes:

```ts
export const CreateBookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  isbn: z.string().min(1),
  publishedYear: z.coerce.number().int().min(0),
  status: z.enum(BOOK_STATUSES),
  rating: z.number().int().min(0).max(5),
})
```

Rules:

- Parse at the route boundary: `CreateBookSchema.parse(req.body)`.
- Parse query strings too; `z.coerce` handles numeric values.
- Let `ZodError` bubble up. The error handler turns it into a `422` with the issue list.
- Reuse constants from `@shiori/shared` for enums and allowed values.
- Keep inferred types local to the API; the response contract lives in the shared package.

## Environment

`src/config/env.ts` validates `process.env` at startup and throws if a required value is missing or too short. The process refuses to boot with an incomplete environment instead of failing later at runtime.

```ts
export const env = EnvSchema.parse(process.env)
```

## Shared types

Shared types describe what crosses the network, not what is stored. Database rows stay inside `db/schema.ts`, and repositories map them to shared types.
