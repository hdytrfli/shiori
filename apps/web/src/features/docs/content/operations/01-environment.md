---
description: Required variables, env files, and how scripts receive them.
---

# Environment

The API validates every variable at startup with Zod. A missing or invalid value stops the process immediately.

| Variable                   | Purpose                                                 |
| -------------------------- | ------------------------------------------------------- |
| `NODE_ENV`                 | `development`, `test`, or `production`                  |
| `PORT`                     | API port (default `4000` locally)                       |
| `LOG_LEVEL`                | Pino level                                              |
| `DATABASE_URL`             | libSQL URL, for example `file:./data/shiori.db`         |
| `DATABASE_AUTH_TOKEN`      | Token for the database connection                       |
| `ACCESS_TOKEN_SECRET`      | JWT signing secret, at least 32 characters              |
| `REFRESH_TOKEN_PEPPER`     | Pepper for refresh token hashes, at least 16 characters |
| `ACCESS_TOKEN_TTL_MINUTES` | Access token lifetime                                   |
| `REFRESH_TOKEN_DAYS`       | Refresh token lifetime                                  |
| `CORS_ORIGIN`              | Comma-separated allowed origins                         |
| `WEB_DIST`                 | Path to the built web app                               |

## Local env files

| File               | Use               |
| ------------------ | ----------------- |
| `.env.development` | Local development |
| `.env.test`        | Automated checks  |
| `.env.production`  | Docker deployment |

The files are ignored by git; `.env.example` is the template.

## Loading env values

Package scripts contain only the plain command. They never pass `--env-file`, so export the file first:

```bash
set -a && . ./.env.development && set +a
pnpm dev
```

Docker passes the production file through `env_file`, so no shell export is needed there.

## Variable naming

Use `SCREAMING_SNAKE_CASE` for server configuration. Web build-time values use the `VITE_` prefix; only `VITE_API_URL` is read by the client today.
