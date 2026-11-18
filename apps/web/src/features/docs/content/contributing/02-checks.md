---
description: Format, lint, typecheck, and build before opening a pull request.
---

# Checks

Run these before opening a pull request:

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm build
```

## What each one covers

| Command          | Scope                                  |
| ---------------- | -------------------------------------- |
| `pnpm format`    | oxfmt formatting across the repo       |
| `pnpm lint`      | oxlint rules across the repo           |
| `pnpm typecheck` | `tsc --noEmit` in every package        |
| `pnpm build`     | shared, API, and web production builds |

## Fixing issues

```bash
pnpm format:fix
pnpm lint:fix
```

Lint warnings are allowed to exist, but errors must be fixed. Typecheck and build must pass.

## Adding a dependency

Add it to the package that uses it:

```bash
pnpm --filter @shiori/web add react-markdown
pnpm --filter @shiori/api add zod
```

Keep shared-only libraries out of the web app and vice versa.

## Docs

Documentation pages are markdown files in `apps/web/src/features/docs/content`. Each file starts with a short description block, then its title:

```markdown
---
description: The four files every API module has, and how to add a new one.
---

# Modules
```

- The description becomes the page overview.
- The `# Title` becomes the page title and the sidebar label.
- The folder decides the section; the filename prefix (`01-`, `02-`) sets the order.
