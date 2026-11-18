---
description: Form primitives, loading, empty, error, and toast patterns.
---

# Forms and states

## Forms

- Use `Field` for the label, hint, and error row.
- Use the shared `Input`, `Textarea`, `Switch`, and `DropdownSelect` primitives.
- Validate on the server; show the returned message in the form.
- Disable the submit button while a mutation is pending and use `isLoading`/`loadingText`.
- Keep local form state in `React.useState`; send a typed payload to the API client.

## Loading

- Use `Skeleton` for content placeholders, never spinners inside cards.
- Keep the previous data while refetching when the table would otherwise flash.

## Empty and error states

| Component      | Use                                        |
| -------------- | ------------------------------------------ |
| `EmptyState`   | No rows matched or nothing exists yet      |
| `ErrorState`   | A query failed and the user can retry      |
| `StateMessage` | Shared layout for empty and error blocks   |
| `StatePage`    | Full-page empty, error, 403, and 404 views |

Every list and table has an empty state. Every query that can fail renders an error state with a retry action.

## Toasts

Use `useToast` for short confirmations and failures:

```ts
toast({ title: "Book saved", description: "The catalog was updated.", tone: "success" })
```

Use a toast for an action the user just performed, and an inline state for content the page could not load.

## Feedback rules

- Alerts stay inline and always end with a tone footer.
- Dialogs and drawers always end with a footer with the actions.
- Confirmations for destructive actions use `ConfirmDialog` with the danger tone.
