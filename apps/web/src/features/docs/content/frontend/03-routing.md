---
description: Provider order, protected routes, and URL state.
---

# Routing and access

Routes are declared in `apps/web/src/app.tsx` inside a single `Routes` tree.

## Providers

The tree is ordered so each provider can use the one above it:

```text
QueryClientProvider
  ThemeProvider
    AuthProvider
      BrowserRouter
        NuqsAdapter
          HoverPopoverProvider
            ToastProvider
              ErrorBoundary
                Routes
```

## Protected routes

```tsx
<Route
  element={
    <RequireAuth>
      <AppShell />
    </RequireAuth>
  }>
  <Route index element={<OverviewPage />} />
  <Route path="books" element={<BooksPage />} />
  <Route path="docs/:section/:doc" element={<DocsPage />} />
</Route>
```

- `RequireAuth` waits for the bootstrap check and redirects to `/login` or `/register`.
- `RequireAdmin` renders the 403 page for members.
- Pages render inside `AppShell` through the router outlet.

## Adding a page

1. Create the page in `src/pages` (for example `pages/books.tsx` or `pages/settings/general.tsx`).
2. Register the route in `app.tsx`.
3. Add a navigation entry in `app-shell.tsx` if it belongs in the sidebar.
4. Compose it with `PageLayout`, `PageContent`, `ContentLayout`, and `Section` (see **Design system → Layouts**).
5. Keep domain pieces such as sheets, columns, and dialogs in `features/<domain>`.

## URL state

`nuqs` keeps table filters, tabs, and other view state in the query string. Use `useQueryState` with a typed parser so links remain shareable:

```ts
const [status, setStatus] = useQueryState("status", parseAsString.withDefault("all"))
```
