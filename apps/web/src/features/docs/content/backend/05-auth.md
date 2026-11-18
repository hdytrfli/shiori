---
description: Access tokens, rotating refresh tokens, guards, and the web session client.
---

# Authentication

## Flow

1. `GET /auth/setup` reports whether an administrator exists.
2. `POST /auth/setup` creates the first admin and returns a session. It is rejected once a user exists.
3. `POST /auth/login` checks the password hash and returns a session.
4. `POST /auth/refresh` rotates the refresh token.
5. `POST /auth/logout` revokes the presented refresh token.
6. `GET /auth/me` returns the current profile.

## Access tokens

- Signed JWTs with the user id, email, name, and role.
- Expire after `ACCESS_TOKEN_TTL_MINUTES`.
- Verified by `requireAuth` on every protected route.
- Sent by the web app as `Authorization: Bearer <token>`.

## Refresh tokens

- Random 48-byte values, returned once and never stored in plain text.
- The database keeps a SHA-256 hash combined with `REFRESH_TOKEN_PEPPER`.
- Each refresh revokes the presented token and issues a new one.
- Reusing a revoked token is treated as theft: every refresh token for that user is revoked.
- Expiry is `REFRESH_TOKEN_DAYS`.

## Guards

- `requireAuth` rejects missing or invalid tokens with `401`.
- `requireAdmin` runs after `requireAuth` and rejects members with `403`.
- `getAuthUser(res)` returns the authenticated user inside a controller.

## Web client

- `tokenStore` keeps the session in local storage.
- The request interceptor attaches the access token.
- A `401` triggers one shared refresh request; queued calls retry after it succeeds.
- A failed refresh clears the session and dispatches `shiori:auth-expired`.
