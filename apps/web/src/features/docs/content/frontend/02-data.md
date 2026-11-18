---
description: The API client, HTTP refresh flow, query keys, and live invalidation.
---

# Data fetching

## API client

`lib/api.ts` groups calls by domain and returns typed data from `@shiori/shared`.

```ts
export const api = {
  books: {
    page: async (query: BookListQuery): Promise<Paginated<Book>> => {
      const response = await http.get<Paginated<Book>>(API_ROUTES.books.page, {
        params: query,
      })
      return response.data
    },
  },
}
```

- Never call `fetch` or axios from a component.
- Keep query parameter names aligned with the API schemas.
- Convert domain types in the client, not in components.

## HTTP layer

`lib/http.ts` attaches the access token, retries once after a refresh on `401`, and deduplicates concurrent refreshes. A failed refresh clears the session and dispatches `shiori:auth-expired`.

## Query keys

Use stable arrays so events can invalidate the right data:

```ts
useQuery({ queryKey: ["books", "page", query], queryFn: () => api.books.page(query) })
useQuery({ queryKey: ["book-stats"], queryFn: api.books.stats })
```

## Live updates

`useServerEvents` opens `/api/v1/events` and maps server events to invalidations:

- `book.*` refreshes books, stats, and the trend.
- `user.*` refreshes the user list.
- `settings.updated` refreshes settings.
- `log.appended` refreshes the activity log.

## Mutations

- Use `useMutation` with the client method.
- Invalidate the keys the change affects.
- Show a toast on success and on failure.
- Keep optimistic updates local to the feature when they are safe.
