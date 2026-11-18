---
description: Responsive tabs, pill tabs, table primitives, and the data table shell.
---

# Tabs and tables

## Underline tabs

`ResponsiveTabs` renders a tab rail with a 2px rounded indicator.

- The rail measures its own width with a `ResizeObserver`.
- Tabs that do not fit are replaced by an ellipsis button.
- The overflow menu lists the hidden tabs and ends with a footer.
- Labels use ellipsis instead of wrapping.
- Tabs never switch to a dropdown on mobile; the overflow rules handle every width.

## Pill tabs

`PillTabs` renders a filled rail with an animated sliding pill.

- Supports icons and accessible labels.
- Measures the active tab and animates the pill with a transform.
- Falls back to the same overflow pattern when items do not fit.
- Uses `rounded-full` because it is a shape, not a container radius.

## Tables

`components/table.tsx` provides `Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell`, and `TableCell`. They carry borders and typography only; spacing belongs to the page.

```tsx
<Table>
  <TableHead>
    <TableRow>
      <TableHeaderCell>Title</TableHeaderCell>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell>{book.title}</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Data table

`DataTable` composes the pieces used by the books and activity pages:

- Search, filters, sorting, and selection.
- Column visibility and pagination.
- Loading, empty, and error states.
- A command bar for bulk actions.

When a table sits in a card, use `CardBody className="p-0"` and drop the table's bottom border so the footer owns the divider.
