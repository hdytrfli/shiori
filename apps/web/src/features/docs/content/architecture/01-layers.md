---
description: How routes, services, and repositories divide responsibility.
---

# Layers

Every API request moves through four layers. Each layer has one job, and dependencies point in a single direction:

```text
route -> service -> repository -> database
```

## Routes

- Parse and validate input with Zod.
- Read the authenticated user from `res.locals`.
- Call exactly one service method.
- Choose the HTTP status and send the response.

Routes never contain business rules and never touch the database.

## Services

- Own business rules, authorization decisions, and side effects.
- Throw typed errors such as `NotFoundError` or `ConflictError`.
- Emit domain events after a successful change.
- Depend on repositories, never on Express.

## Repositories

- Contain Drizzle queries only.
- Use the relational query API (`findFirst`, `findMany`, `$count`) when it fits.
- Return database rows or mapped domain objects.
- Never emit events and never throw HTTP errors.

## Shared contracts

`packages/shared` holds the types returned across the boundary, the API route constants, roles, statuses, and the server event map. The API and the web app both import from it, so a change to a response shape is visible to both.

## Dependency wiring

`container.ts` builds repositories, services, and the event bus once. Routers receive services as arguments, which keeps them free of imports from the container and makes them easy to test.
