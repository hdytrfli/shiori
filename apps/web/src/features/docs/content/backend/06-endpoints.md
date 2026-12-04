---
description: Every route, its access level, and the response conventions.
---

# Endpoints

All routes live under `/api/v1`. Health is the only unversioned route.

| Method | Path                    | Access        | Purpose                   |
| ------ | ----------------------- | ------------- | ------------------------- |
| GET    | `/api/health`           | public        | Liveness probe            |
| GET    | `/api/v1/auth/setup`    | public        | Whether setup is required |
| POST   | `/api/v1/auth/setup`    | public        | Create the first admin    |
| POST   | `/api/v1/auth/login`    | public        | Start a session           |
| POST   | `/api/v1/auth/refresh`  | public        | Rotate the refresh cookie |
| POST   | `/api/v1/auth/logout`   | public        | Clear the refresh cookie  |
| GET    | `/api/v1/auth/me`       | authenticated | Current profile           |
| GET    | `/api/v1/books/page`    | authenticated | Paginated, filtered list  |
| GET    | `/api/v1/books/stats`   | authenticated | Counts by status          |
| GET    | `/api/v1/books/trend`   | authenticated | Daily activity points     |
| POST   | `/api/v1/books`         | authenticated | Create a book             |
| PATCH  | `/api/v1/books/:id`     | authenticated | Update a book             |
| DELETE | `/api/v1/books/:id`     | authenticated | Delete a book             |
| GET    | `/api/v1/users`         | admin         | List accounts             |
| POST   | `/api/v1/users`         | admin         | Create an account         |
| PATCH  | `/api/v1/users/:id`     | admin         | Update an account         |
| DELETE | `/api/v1/users/:id`     | admin         | Delete an account         |
| GET    | `/api/v1/settings`      | authenticated | Read app settings         |
| PUT    | `/api/v1/settings`      | admin         | Update app settings       |
| GET    | `/api/v1/shortcuts`     | authenticated | List shortcuts            |
| POST   | `/api/v1/shortcuts`     | admin         | Create a shortcut         |
| PATCH  | `/api/v1/shortcuts/:id` | admin         | Update a shortcut         |
| DELETE | `/api/v1/shortcuts/:id` | admin         | Delete a shortcut         |
| GET    | `/api/v1/logs`          | admin         | Paginated activity log    |
| POST   | `/api/v1/logs/delete`   | admin         | Delete log entries        |
| GET    | `/api/v1/events`        | authenticated | Server-sent events        |

## Conventions

- Use the constants in `API_ROUTES` instead of hardcoding paths.
- `/auth/refresh` and `/auth/logout` read the HttpOnly `shiori_refresh` cookie; they do not accept a token in the body.
- Query parameters are validated with Zod.
- Errors always use the `{ error: { code, message, details } }` envelope.
- Deletes return `204`, creations return `201`.
