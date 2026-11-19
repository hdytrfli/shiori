---
description: How the monorepo is laid out and where each kind of code belongs.
---

# Project structure

```text
shiori/
├── apps/api/
│   ├── drizzle/              generated migrations
│   └── src/
│       ├── config/           env schema and logger
│       ├── db/               schema, client, mappers, seed
│       ├── errors/           AppError classes and error handler
│       ├── events/           typed event bus, hooks, SSE route
│       ├── lib/              tokens and shared utilities
│       ├── middleware/       auth guards
│       ├── modules/          auth, books, logs, settings, shortcuts, users
│       ├── app.ts            Express wiring and static hosting
│       ├── container.ts      dependency graph
│       ├── index.ts          process bootstrap
│       └── router.ts         /api/v1 router
├── apps/web/
│   └── src/
│       ├── components/       foundations, controls, forms, display, surfaces, navigation, overlays, tables, charts, layout
│       ├── features/         domain pieces, providers
│       ├── hooks/            auth, theme, toasts, events
│       ├── lib/              api client, http, format, dates, tokens
│       ├── pages/            route-level pages
│       ├── app.tsx           providers and routes
│       └── index.css         theme tokens and motion
└── packages/shared/
    └── src/                  types, constants, API routes, event map
```

## Rules of thumb

- HTTP concerns stay in `*.routes.ts`.
- Business rules live in `*.service.ts`.
- Drizzle queries live in `*.repository.ts`.
- Anything both packages need belongs in `packages/shared`.
- Web pages live under `features/<domain>` and import primitives from `components`.

## Where things are wired

- API dependencies are created once in `apps/api/src/container.ts`.
- API routes are mounted once in `apps/api/src/router.ts`.
- Web providers and routes are declared in `apps/web/src/app.tsx`.
- Navigation lives in `apps/web/src/components/layout/app-shell.tsx`.
