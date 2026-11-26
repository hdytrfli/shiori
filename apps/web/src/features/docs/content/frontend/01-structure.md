---
description: Feature folders, shared component layers, and the page contract.
---

# Frontend structure

The web app is organized by feature, with shared primitives underneath.

## Pages

`src/pages` holds route-level components, separate from the component library:

```text
pages/
  overview.tsx
  books.tsx
  logs.tsx
  components/
    layout.tsx
    catalog.tsx
    foundations.tsx
    controls.tsx
    forms.tsx
    display.tsx
    navigation.tsx
    charts.tsx
    surfaces.tsx
    overlays.tsx
    tables.tsx
    page-layouts.tsx
  layouts/
    split.tsx
    stacked.tsx
    tabbed.tsx
  docs.tsx
  auth/
    login.tsx
    register.tsx
  errors/
    not-found.tsx
    forbidden.tsx
  settings/
    layout.tsx
    general.tsx
    shortcuts.tsx
    users.tsx
```

- A page composes layout, data, and feature components.
- Routes point at these files from `app.tsx`.

## Features

`src/features/<domain>` holds the domain pieces a page composes:

```text
features/
  app/
    app-shell.tsx
  auth/
    auth-layout.tsx
    auth-provider.tsx
  books/
    book-sheet.tsx
    columns.tsx
    status-badge.tsx
```

- Feature-specific components stay in the feature folder.
- Providers and shared state (auth, theme) live here too.
- Anything reused by a second feature moves to `components`.

## Component layers

| Folder                   | Purpose                                            |
| ------------------------ | -------------------------------------------------- |
| `components/foundations` | Typography, headings, avatars                      |
| `components/controls`    | Buttons and ratings                                |
| `components/forms`       | Fields, inputs, selects, toggles, ranges           |
| `components/display`     | Badges, status, skeletons, dividers                |
| `components/surfaces`    | Cards, alerts, state blocks                        |
| `components/navigation`  | Tabs, trees, navigation drawer                     |
| `components/overlays`    | Dialogs, drawers, menus, popovers, toasts          |
| `components/tables`      | Table primitives, data table, filters, pagination  |
| `components/charts`      | Charts, trackers, stat tiles                       |
| `components/layout`      | Page layouts, form grids, lists, and detail blocks |

## Supporting modules

- `lib/api.ts` is the only place that knows endpoint paths and response types.
- `lib/http.ts` owns the axios instance, auth header, and refresh retry.
- `lib/format.ts` exports `cn` and formatting helpers.
- `hooks/` contains auth, theme, toast, date, server event, and set-selection hooks.
- `hooks/use-set.ts` manages `Set` state with `values`, `size`, `has`, `add`, `remove`, `toggle`, `replace`, and `clear`; pass `replace` to table selection callbacks.

## Page contract

Pages use `PageLayout` for page padding, the global max width, the eyebrow, title, description, actions, and tabs. Heading actions sit on the right and align to the bottom; use them for a back link (“Back to catalog”) or one page-level action. Page overviews clamp to two lines with an ellipsis; keep the essential context in the first sentence. Content uses `PageContent`, `ContentLayout`, and `Section` instead of ad hoc wrappers. `ContentLayout` owns the `gap-8` and optional dividers; `Section` only provides the split (`splitLayout`) or stacked layout. See **Design system → Layouts**.

Pages should be almost entirely composition. Use the shared components with their built-in styles and props; do not repaint them with one-off classes. Add a class only for placement or width when the component has no prop for it. If the same override appears twice, move it into the component.
