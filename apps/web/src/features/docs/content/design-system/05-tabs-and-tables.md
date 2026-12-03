---
description: Responsive tabs, pill tabs, table primitives, and the data table shell.
---

# Tabs and tables

## Underline tabs

`ResponsiveTabs` renders a tab rail with a 2px rounded indicator.

- The rail measures its own width with a `ResizeObserver`.
- The indicator appears instantly on mount and only transitions when the active tab changes; resize jumps are instant.
- Tabs that do not fit are replaced by an ellipsis button.
- The overflow menu lists the hidden tabs and ends with a footer.
- Labels use ellipsis instead of wrapping.
- Tabs never switch to a dropdown on mobile; the overflow rules handle every width.

## Data table parts

- `DataTableRoot` owns data, columns, selection, visibility, sorting, and paging state.
- `DataTableToolbar`, `DataTableBulkActions`, `DataTableContent`, and `DataTableFooter` are ordered slots.
- `DataTable` composes the standard order.

## Table popovers and pagination

- `TablePopoverRoot`, `TablePopoverTrigger`, `TablePopoverContent`, `TablePopoverLabel`, `TablePopoverBody`, and `TablePopoverActions` compose the standard popover.
- `TablePaginationRoot`, `TablePaginationSummary`, `TablePaginationSize`, and `TablePaginationControls` compose pagination.

## Pill tabs

`PillTabs` renders a filled rail with an animated sliding pill.

- Supports icons and accessible labels.
- Measures the active tab and animates the pill with a transform only when the value changes.
- Falls back to the same overflow pattern when items do not fit.
- Uses `rounded-full` because it is a shape, not a container radius.

## Tables

`components/tables/table.tsx` provides `Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell`, and `TableCell`. Text cells use `h-12 px-4 py-2` (`h-10` in the small variant); icon cells are fixed `40×40` with `p-1`. Rows add no padding or height of their own.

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

## Filters and pagination

- `DataTableFilter` is a preset over `FilterRoot`, `FilterTrigger`, `FilterContent`, `FilterSearch`, `FilterOptions`, `FilterFooter`, `FilterReset`, and `FilterApply`.
- The plus icon clears the filter; the popover commits with **Apply**.
- Active filters list their labels in the trigger and keep the popover footer honest.
- `TablePagination` owns the page, page size, and range text; its page controls are a `GroupWrapper`.
- Text cells share `px-4 py-2`; heights differ: `h-12` by default and `h-10` for the small variant. Icon cells are the square exception at `40×40` with a 4px inset.
- Bulk actions live in the command bar above the table, not in the toolbar row.

## Data table

`DataTable` composes the pieces used by the books and activity pages:

- Search, filters, sorting, and selection.
- Column visibility and pagination.
- Loading uses `TableSkeleton` rows, which inherit the table row size; empty and error states keep their dedicated layouts.
- A command bar for bulk actions.

When a table sits in a card, use `CardBody className="p-0"` and drop the table's bottom border so the footer owns the divider.
