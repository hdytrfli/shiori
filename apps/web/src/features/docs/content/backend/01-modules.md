---
description: The four files every API module has, and how to add a new one.
---

# Modules

Each domain lives in `apps/api/src/modules/<name>` with four files:

```text
books.schema.ts      Zod schemas for request input
books.repository.ts  Drizzle queries
books.service.ts     business rules and events
books.routes.ts      Express router
```

## Add a module

1. Add the domain types to `packages/shared/src/types.ts` and, if needed, route constants to `constants.ts`.
2. Describe request input in `<name>.schema.ts`.
3. Write the queries in `<name>.repository.ts`.
4. Put rules and events in `<name>.service.ts`.
5. Build the router in `<name>.routes.ts` with `createXRouter(service)`.
6. Wire the repository and service in `container.ts`.
7. Mount the router in `router.ts`.
8. Add the client methods and query keys in the web app.

## Skeleton

```ts
export function createBooksRouter(service: BooksService): Router {
  const router = Router()

  router.post("/", requireAuth, async (req, res) => {
    const input = CreateBookSchema.parse(req.body)
    const user = getAuthUser(res)
    const book = await service.create(input, user.id)
    res.status(201).json(book)
  })

  return router
}
```

## Service rules

- Services receive repositories through the constructor.
- Services return domain types from `@shiori/shared`.
- Convert rows with the mappers in `db/mappers.ts`; never leak column names.
- Emit an event after the write succeeds, not before.
- Throw `AppError` subclasses for expected failures.
