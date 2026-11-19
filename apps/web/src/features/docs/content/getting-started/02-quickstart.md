---
description: Install the workspace, configure the environment, and start both apps locally.
---

# Quickstart

## Requirements

- Node.js 22 or newer.
- pnpm 11 (`corepack enable` picks up the version pinned in `package.json`).

## Run locally

```bash
pnpm install
cp .env.example .env.development
```

Fill in the secrets in `.env.development`, then export the file in your shell. Scripts never load env files themselves:

```bash
set -a && . ./.env.development && set +a
```

Create the database, then start both apps:

```bash
pnpm --filter @shiori/api db:push
pnpm dev
```

- Web: http://localhost:5174
- API: http://localhost:4000
- Health: http://localhost:4000/api/health

The first visit to `/login` redirects to `/register` while no administrator exists. The account created there becomes the admin.

## Common scripts

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `pnpm dev`        | Runs every package in parallel |
| `pnpm build`      | Builds every package           |
| `pnpm typecheck`  | Typechecks every package       |
| `pnpm lint`       | Runs oxlint over the repo      |
| `pnpm format`     | Checks formatting with oxfmt   |
| `pnpm format:fix` | Rewrites files with oxfmt      |

Package scripts are standard commands. Run them with a filter, for example `pnpm --filter @shiori/api db:generate`.

## Vite proxy

The web dev server proxies `/api` to `http://127.0.0.1:4000`, so the app can call the API with relative URLs. In production the API serves the built web assets from the same origin.
