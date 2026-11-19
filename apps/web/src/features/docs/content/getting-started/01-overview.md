---
description: What Shiori is, what ships with it, and how these docs are organized.
---

# Overview

Shiori is a small library workspace: a catalog of books, the people who borrow them, and the activity that ties both together. The repository is a pnpm monorepo with three packages:

| Package          | Responsibility                                         |
| ---------------- | ------------------------------------------------------ |
| `@shiori/api`    | Express 5 API, Drizzle/libSQL database, auth, events   |
| `@shiori/web`    | React 19 app, Vite, Tailwind v4, Radix, TanStack Query |
| `@shiori/shared` | Types, constants, API routes, and event contracts      |

## What is included

- Email and password auth with rotating refresh tokens.
- First-run setup that creates the initial administrator.
- Books with search, filters, sorting, pagination, and a detail sheet.
- Users, settings, shortcuts, and an admin-only activity log.
- Typed server events streamed over SSE and consumed by the web app.
- A component catalog at `/components` and these docs at `/docs`.

## How to read these docs

The sections follow the way the code is organized, not the order it was written:

- **Getting started** gets the workspace running.
- **Architecture** explains the layers and the request path.
- **Backend** covers modules, the database, validation, events, and auth.
- **Frontend** covers structure, data fetching, routing, and states.
- **Design system** explains tokens, surfaces, components, feedback, tabs, tables, trees, layouts, and charts.
- **Operations** covers environment, the database, and deployment.
- **Contributing** lists the conventions and checks every change should follow.

If you are adding a feature, read **Architecture** and **Backend** first, then the matching **Frontend** page.
