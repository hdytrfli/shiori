---
description: Feature folders, shared component layers, and the page contract.
---

# Frontend structure

The web app is organized by feature, with shared primitives underneath.

## Features

`src/features/<domain>` holds a page and its local pieces:

```text
features/books/
  books-page.tsx
  book-sheet.tsx
  book-form.tsx
```

- A page composes layout, data, and components.
- Feature-specific components stay in the feature folder.
- Anything reused by a second feature moves to `components`.

## Component layers

| Folder                  | Purpose                                                     |
| ----------------------- | ----------------------------------------------------------- |
| `components/tremor`     | Low-level primitives: card, input, dropdown, dialog, drawer |
| `components/ui`         | Composed primitives: alert, avatar, badge, state components |
| `components/charts`     | Chart and tracker components                                |
| `components/data-table` | Table shell, filters, pagination                            |
| `components/layout`     | App shell, page and section layouts                         |
| `components/navigation` | Tabs and navigation pieces                                  |
| `components/feedback`   | Toasts, confirm dialogs, error boundary                     |

## Supporting modules

- `lib/api.ts` is the only place that knows endpoint paths and response types.
- `lib/http.ts` owns the axios instance, auth header, and refresh retry.
- `lib/format.ts` exports `cn` and formatting helpers.
- `hooks/` contains auth, theme, toast, date, and server event hooks.

## Page contract

Pages use `PageLayout` for the eyebrow, title, description, actions, and tabs. Content is composed from sections and cards rather than ad hoc wrappers.
