# Shiori

A book-management monorepo starter built around a typed API, durable auth, server-side tables, live updates, and the full Tremor UI component set.

## Stack

- **Monorepo:** pnpm workspaces
- **API:** Express, TypeScript, Zod, Pino
- **Database:** libSQL + Drizzle ORM
- **Web:** React 19, Vite, Tailwind CSS v4, TanStack Query, nuqs, Axios
- **Components:** vendored Tremor set with OKLCH tokens
- **Events:** typed event bus + resource hooks + authenticated SSE stream
- **Auth:** short-lived JWT access tokens + rotating refresh tokens

## Structure

```text
apps/
  api/
    src/
      config/       env, constants, logger
      db/           client, schema, seed
      errors/       custom errors + catch-all handler
      events/       event bus, hooks, SSE route
      middleware/   auth
      modules/      auth, books, logs, settings, shortcuts, users
  web/
    src/
      app.tsx       providers and router
      main.tsx      entry point
      components/
        data-table/ reusable server-side table system
        feedback/   toast provider and surface
        layout/     app shell, auth, page, and section layouts
        navigation/ nav drawer and responsive tabs
        tremor/     full component set
        ui/         public primitive barrel
      features/
        auth/ books/ logs/ overview/ settings/
        shortcuts/ showcase/ theme/ users/
      hooks/        use-auth, use-theme, use-toast, use-server-events…
      lib/          api, http, query client, tokens, aliases
packages/
  shared/           shared types, constants, event contracts
```

## Local development

```bash
pnpm install
cp .env.example .env.development
set -a && . ./.env.development && set +a
pnpm dev
```

- Web: http://localhost:5173
- API: http://localhost:4000
- Vite proxies `/api` to the API.

On a fresh database, open the web app and create the first administrator from
the registration page. No credentials are seeded from the environment.

## Environment

Environment files are validated by Zod with no defaults. Every value is
required.

- `.env.development` — local defaults, exported into your shell before running
- `.env.test` — isolated test database
- `.env.production` — production template, supplied by `env_file` in Docker

Scripts contain only the plain command; they never point at an env file.
Export the variables yourself before running, for example
`set -a && . ./.env.development && set +a`.

`DATABASE_AUTH_TOKEN` is required by the schema. Local `file:` databases ignore
it, so any placeholder works; remote libSQL/Turso URLs use it for
authentication.

## Scripts

```bash
pnpm dev          # API + web
pnpm build        # API bundle + web build
pnpm typecheck    # all workspaces
pnpm lint         # check with oxlint
pnpm lint:fix     # apply oxlint fixes
pnpm format       # check formatting with oxfmt
pnpm format:fix   # apply oxfmt formatting

pnpm --filter @shiori/api db:generate  # generate Drizzle migration files
pnpm --filter @shiori/api db:migrate   # apply Drizzle migrations
pnpm --filter @shiori/api db:push      # push schema directly (prototyping only)
```

## Frontend patterns

- Absolute imports through `@/`.
- Custom hooks live in `src/hooks` and use the `use-` file prefix.
- Styling lives in components; layouts only manage layout.
- Use cards sparingly. Prefer spacing and dividers for hierarchy; every card closes with a footer.
- Layouts: `AuthLayout` for sign-in, `PageLayout` for full and tabbed pages,
  and `SectionLayout` for settings-style rows.
- `ResponsiveTabs` and `NavDrawer` live under `components/navigation`.
- Tabbed pages share the same 40/60 side-label to content split.
- `components/data-table/DataTable` is the reusable server-side table:
  - search, multi-select filters, sorting, pagination, URL state
  - column visibility, selection, bulk actions, row click
- Feature folders own their columns, sheets, queries, and page composition.
- Books and users use right-side sheets for detail edits.
- The `/components` page documents all UI primitives, charts, overlays, and
  table variants.
- All colors use OKLCH tokens and support light/dark mode.

## Backend patterns

```text
routes → services → repositories → Drizzle → libSQL
```

- `apps/api/src/router.ts` composes the module routers and is mounted under
  `/api/v1` (`API_PREFIX` in the shared package), so versioning changes one
  constant.

- Absolute imports use `@/`. tsx resolves them in dev (`tsconfig.dev.json`
  carries the `baseUrl` tsx needs) and tsup aliases them when building.
- Repositories own database access.
- Services own rules, token rotation, logs, and event publishing.
- Routes validate with Zod and return typed DTOs.
- Express 5 forwards rejected promises to the error middleware, so routes use
  plain async controllers without a wrapper.
- Custom `AppError` subclasses feed one catch-all JSON error envelope.
- Pino handles request and application logging.
- Services publish typed events; `events/hooks.ts` registers side effects and
  writes durable log rows.
- SSE is authenticated with the bearer token and consumed with `fetch`.

## Authentication

- Access token: signed JWT, short-lived.
- Refresh token: opaque random value, hashed in the database.
- Refresh tokens rotate on every use and are revoked on logout.
- Axios performs a single-flight refresh on `401` and retries the original request.
- The SSE client refreshes and reconnects automatically.

## Database

Apply migrations with `pnpm db:migrate` before starting the API. Seeding still
runs on startup. Drizzle definitions live in `apps/api/src/db/schema.ts` and
migrations live in `apps/api/drizzle`. The local database defaults to
`data/shiori.db` and is gitignored.
