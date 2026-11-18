---
description: The middleware, auth, validation, and error path every API request follows.
---

# Request lifecycle

## Middleware

`createApp` installs the global middleware in this order:

1. `helmet` for security headers, with CSP left to the frontend.
2. `cors` using the comma-separated `CORS_ORIGIN` list.
3. `express.json` with a 1 MB limit.
4. `pino-http` request logging.
5. `GET /api/health`, which stays outside the versioned API.
6. The versioned router at `/api/v1`.
7. A JSON 404 handler for unknown `/api` paths.
8. Static hosting for the built web app, if `WEB_DIST` exists.
9. The central error handler.

## Inside a module

```text
router.get("/page", requireAuth, async (req, res) => {
  const query = BookPageQuerySchema.parse(req.query)
  const page = await service.page(query)
  res.json(page)
})
```

Express 5 forwards rejected promises to the error handler automatically, so controllers are plain `async` functions with no wrapper.

## Auth state

`requireAuth` verifies the bearer token and stores an `AuthUser` on `res.locals.user`. Controllers read it with `getAuthUser(res)`. `requireAdmin` runs after `requireAuth` and rejects members with a 403.

## Error responses

Every failure returns the same envelope:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Book not found",
    "details": null
  }
}
```

- `ZodError` becomes `422 VALIDATION_ERROR` with the issue list in `details`.
- `AppError` subclasses keep their status and code.
- Anything else becomes `500 INTERNAL_ERROR`; the message is hidden in production.

## Status codes

- `200` for reads and updates.
- `201` for created resources and the initial setup.
- `204` for logouts and deletes.
