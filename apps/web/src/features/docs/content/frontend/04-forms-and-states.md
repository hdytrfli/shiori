---
description: Form primitives, loading, empty, error, and toast patterns.
---

# Forms and states

## Forms

- Use `Field` for the label, hint, and error row. Required fields show a red asterisk after the label.
- Use the shared `Input`, `Textarea`, `Switch`, and `DropdownSelect` primitives.
- Validate on the server; show the returned message in the form.
- Disable the submit button while a mutation is pending and use `isLoading`/`loadingText`.
- Use `React.useState` for simple forms and `react-hook-form` when fields need rules; send a typed payload to the API client.
- Set `error` on `Field`; inputs, textareas, selects, comboboxes, and multi-selects read the field state, switch to the error border, and link the message with `aria-describedby`.
- Use `Field group` around radio groups or any field with several controls, so the label does not forward clicks to one control.
- Use `FormGrid` for form layout. It renders a two-column grid from `sm` up; mark long fields with `Field full`, and textareas span automatically.
- Multi-select, multi-combobox, and filter triggers share `summarizeSelection`: one label, two labels separated by commas, then “First and N more”.
- Use `OptionCard control="switch"` for a standalone boolean setting; the whole card is clickable, unlike a bare `Switch` and label.
- Textareas always span the full row in a field grid, whether wrapped in `Field` or placed directly.
- Wrap an input and its action in `GroupWrapper` to share one border and a single set of end radii.

## Validated forms

Use `react-hook-form` for forms with rules. Register the control, pass the message to `Field`'s `error`, and the field context handles the red border, `aria-invalid`, and `aria-describedby`.

```tsx
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<ProjectFormValues>()

<Field label="Reference" required error={errors.reference?.message}>
  <Input
    {...register("reference", {
      required: "Enter a reference.",
      pattern: { value: /^PRJ-\d{4}$/, message: "Use the format PRJ-1234." },
    })}
  />
</Field>
```

- Show errors inline, not in a toast; reserve toasts for submission results.
- Use `isSubmitting` for the button’s loading state.
- Reset the form after a successful submit.

## Selects

- `DropdownSelect` is the single-choice picker for short lists.
- `MultiSelect` uses checkbox options, keeps the menu open while toggling, and summarizes the selection in the trigger.
- `Combobox` adds a search field for long lists, groups options under labels, and chooses the first match on Enter.
- `MultiCombobox` adds search to the multi-select and keeps the list open while values toggle.
- Every picker keeps its actions in a footer, so an open menu or popover still closes with context.

```tsx
<MultiSelect value={values} onChange={setValues} options={statusOptions} />
<Combobox value={bookId} onChange={setBookId} options={bookOptions} />
```

## Choice cards

`OptionCard` puts a title, description, and control in one clickable container. Clicking the card commits the change; the control stays keyboard reachable.

```tsx
<OptionCard
  control="switch"
  checked={notifications}
  onChange={setNotifications}
  title="Email notifications"
  description="Send a digest when a loan is due."
/>
```

- Use `control="checkbox"`, `"switch"`, or `"radio"`.
- Wrap radio cards in `RadioGroup` and give each card a `value`.
- Clicking the control itself does not double-toggle; the card handles the rest of the surface.

## Toolbar filters

`DataTableFilter` is the filter control used above tables:

- The trigger is a secondary button that shows the current selection.
- The plus icon clears the filter without opening the popover.
- Options are checkboxes, so a filter can hold more than one value.
- The footer holds **Reset** and **Apply**; the selection stays local until apply.
- It renders the same in the catalog under **Forms → Filter button**.

```tsx
<DataTableFilter
  filter={{
    id: "status",
    label: "Status",
    options: statusOptions,
    value: filterValues,
    onChange: setFilterValues,
  }}
/>
```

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
toast({ title: "Project saved", description: "The list was updated.", tone: "success" })
```

Use a toast for an action the user just performed, and an inline state for content the page could not load. Authentication failures (sign in, setup) use toasts; alerts are reserved for persistent inline states.

## Feedback rules

- Alerts stay inline and always end with a tone footer.
- Dialogs and drawers always end with a footer with the actions.
- Confirmations for destructive actions use `ConfirmDialog` with the danger tone.
