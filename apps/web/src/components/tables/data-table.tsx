import { ChevronDown, ChevronUp, Settings2 } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Button } from "@/components/controls/button"
import { Checkbox } from "@/components/forms/checkbox"
import { Input } from "@/components/forms/input"
import {
  CommandBar,
  CommandBarBar,
  CommandBarCommand,
  CommandBarSeperator,
  CommandBarValue,
} from "@/components/overlays/command-bar"
import { PopoverClose } from "@/components/overlays/popover"
import { EmptyState } from "@/components/surfaces/empty-state"
import { ErrorState } from "@/components/surfaces/error-state"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/tables/table"
import { TablePagination } from "@/components/tables/table-pagination"
import { TableSkeleton } from "@/components/tables/table-skeleton"
import { cn } from "@/lib/format"

import { DataTableFilter } from "./data-table-filter"
import { TablePopover } from "./table-popover"
import type {
  DataTableBulkAction,
  DataTableFilterConfig,
  DataTableProps,
  SortDirection,
} from "./types"

const dataTableRow = tv({
  base: "cursor-pointer hover:bg-surface-muted",
  variants: {
    selected: {
      true: "bg-surface-muted",
    },
  },
})

interface DataTableColumnMeta {
  id: string
  header: string
  sortable?: boolean
  sortKey?: string
  className?: string
  headerClassName?: string
}

interface DataTableRowView {
  id: string
  cells: Record<string, React.ReactNode>
  onClick?: () => void
}

interface DataTableContextValue {
  columns: DataTableColumnMeta[]
  visibleColumns: DataTableColumnMeta[]
  rows: DataTableRowView[]
  visibility: Record<string, boolean>
  toggleVisibility: (id: string) => void
  resetVisibility: () => void
  selectable: boolean
  selected: Set<string>
  allSelected: boolean
  toggleAll: () => void
  toggleRow: (id: string) => void
  clearSelection: () => void
  filters: DataTableFilterConfig[]
  search: string
  searchPlaceholder: string
  onSearchChange: (value: string) => void
  toolbarActions?: React.ReactNode
  bulkActions: DataTableBulkAction[]
  sort: string
  direction: SortDirection
  onSortChange: (column: string) => void
  loading: boolean
  hasData: boolean
  error?: Error | null
  onRetry?: () => void
  emptyIcon?: React.ElementType
  emptyTitle: string
  emptyDescription: string
  page: number
  pages: number
  total: number
  size: number
  onPageChange: (page: number) => void
  onPageSizeChange?: (size: number) => void
}

const DataTableContext = React.createContext<DataTableContextValue | null>(null)

function useDataTable() {
  const context = React.useContext(DataTableContext)
  if (context === null) throw new Error("DataTable parts must be used inside DataTableRoot.")
  return context
}

function isColumnVisible(visibility: Record<string, boolean>, id: string): boolean {
  const value = visibility[id]
  if (value === undefined) return true
  return value
}

export function DataTableRoot<Row>({
  data,
  columns,
  getRowId,
  loading,
  error,
  onRetry,
  emptyIcon,
  search,
  searchPlaceholder = "Search...",
  onSearchChange,
  filters = [],
  sort,
  direction,
  onSortChange,
  page,
  size,
  onPageChange,
  onPageSizeChange,
  selected = new Set<string>(),
  onSelectedChange,
  onRowClick,
  toolbarActions,
  bulkActions = [],
  emptyTitle = "No results",
  emptyDescription = "Try changing the filters or adding a new record.",
  children,
}: DataTableProps<Row> & { children: React.ReactNode }) {
  const [visibility, setVisibility] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    for (const column of columns) {
      initial[column.id] = !column.hiddenByDefault
    }
    return initial
  })

  const columnMeta = React.useMemo(() => {
    return columns.map((column) => {
      return {
        id: column.id,
        header: column.header,
        sortable: column.sortable,
        sortKey: column.sortKey,
        className: column.className,
        headerClassName: column.headerClassName,
      }
    })
  }, [columns])

  const visibleColumns = columnMeta.filter((column) => {
    return isColumnVisible(visibility, column.id)
  })

  const rows = React.useMemo(() => {
    const items = data === undefined ? [] : data.items
    return items.map((row) => {
      const id = getRowId(row)
      const cells: Record<string, React.ReactNode> = {}
      for (const column of columns) {
        cells[column.id] = column.cell(row)
      }
      return {
        id,
        cells,
        onClick: onRowClick === undefined ? undefined : () => onRowClick(row),
      }
    })
  }, [columns, data, getRowId, onRowClick])

  const allSelected =
    rows.length > 0 &&
    rows.every((row) => {
      return selected.has(row.id)
    })

  const toggleAll = () => {
    if (onSelectedChange === undefined) return
    if (allSelected) {
      onSelectedChange(new Set())
      return
    }
    onSelectedChange(
      new Set(
        rows.map((row) => {
          return row.id
        }),
      ),
    )
  }

  const toggleRow = (id: string) => {
    if (onSelectedChange === undefined) return
    const next = new Set(selected)
    if (next.has(id)) {
      next.delete(id)
    } else {
      next.add(id)
    }
    onSelectedChange(next)
  }

  const clearSelection = () => {
    if (onSelectedChange === undefined) return
    onSelectedChange(new Set())
  }

  const toggleVisibility = (id: string) => {
    setVisibility((current) => {
      return { ...current, [id]: !isColumnVisible(current, id) }
    })
  }

  const resetVisibility = () => {
    const next: Record<string, boolean> = {}
    for (const column of columns) {
      next[column.id] = !column.hiddenByDefault
    }
    setVisibility(next)
  }

  const context: DataTableContextValue = {
    columns: columnMeta,
    visibleColumns,
    rows,
    visibility,
    toggleVisibility,
    resetVisibility,
    selectable: onSelectedChange !== undefined,
    selected,
    allSelected,
    toggleAll,
    toggleRow,
    clearSelection,
    filters,
    search,
    searchPlaceholder,
    onSearchChange,
    toolbarActions,
    bulkActions,
    sort,
    direction,
    onSortChange,
    loading,
    hasData: data !== undefined,
    error,
    onRetry,
    emptyIcon,
    emptyTitle,
    emptyDescription,
    page,
    pages: data === undefined ? 1 : data.pages,
    total: data === undefined ? 0 : data.total,
    size,
    onPageChange,
    onPageSizeChange,
  }

  return (
    <DataTableContext.Provider value={context}>
      <div className="space-y-5">{children}</div>
    </DataTableContext.Provider>
  )
}

function DataTableHeader({
  column,
  sort,
  direction,
  onSortChange,
}: {
  column: DataTableColumnMeta
  sort: string
  direction: SortDirection
  onSortChange: (column: string) => void
}) {
  if (column.sortable !== true) return <span>{column.header}</span>
  const key = column.sortKey === undefined ? column.id : column.sortKey
  const active = sort === key
  return (
    <button
      type="button"
      onClick={() => {
        return onSortChange(key)
      }}
      className={cn(
        "-mx-1 inline-flex items-center gap-1 rounded px-1 py-0.5 text-ink transition",
        "hover:bg-surface-muted",
      )}>
      {column.header}
      {active && direction === "asc" && <ChevronUp className="size-3.5" />}
      {active && direction === "desc" && <ChevronDown className="size-3.5" />}
    </button>
  )
}

function DataTableViewOptions() {
  const table = useDataTable()

  return (
    <TablePopover
      align="end"
      label="Display properties"
      className="w-60"
      trigger={
        <Button
          variant="ghost"
          shape="icon"
          className="ml-auto hidden lg:flex"
          tooltip="View options">
          <Settings2 />
        </Button>
      }
      actions={
        <React.Fragment>
          <Button variant="ghost" size="sm" onClick={table.resetVisibility}>
            Reset
          </Button>
          <PopoverClose asChild>
            <Button size="sm" className="ml-auto">
              Done
            </Button>
          </PopoverClose>
        </React.Fragment>
      }>
      <div className="flex flex-col">
        {table.columns.map((column) => {
          return (
            <label key={column.id} className="shiori-menu-option">
              <Checkbox
                checked={isColumnVisible(table.visibility, column.id)}
                onCheckedChange={() => {
                  return table.toggleVisibility(column.id)
                }}
              />
              <span>{column.header}</span>
            </label>
          )
        })}
      </div>
    </TablePopover>
  )
}

export function DataTableToolbar() {
  const table = useDataTable()

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex w-full flex-col gap-2 sm:w-fit sm:flex-row sm:items-center">
        {table.filters.map((filter) => {
          return <DataTableFilter key={filter.id} filter={filter} />
        })}
        <div className="relative w-full sm:w-64">
          <Input
            type="search"
            value={table.search}
            onChange={(event) => {
              return table.onSearchChange(event.target.value)
            }}
            onClear={() => {
              return table.onSearchChange("")
            }}
            placeholder={table.searchPlaceholder}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        {table.toolbarActions}
        <DataTableViewOptions />
      </div>
    </div>
  )
}

export function DataTableBulkActions() {
  const table = useDataTable()

  if (table.selected.size === 0 || table.bulkActions.length === 0) return null

  return (
    <CommandBar open>
      <CommandBarBar>
        <CommandBarValue>{table.selected.size} selected</CommandBarValue>
        {table.bulkActions.map((action) => {
          return (
            <React.Fragment key={action.label}>
              <CommandBarSeperator />
              <CommandBarCommand
                label={action.label}
                action={action.onAction}
                shortcut={{ shortcut: action.shortcut }}
                disabled={action.disabled}
              />
            </React.Fragment>
          )
        })}
        <CommandBarSeperator />
        <CommandBarCommand
          label="Clear"
          action={table.clearSelection}
          shortcut={{ shortcut: "Escape", label: "esc" }}
        />
      </CommandBarBar>
    </CommandBar>
  )
}

export function DataTableContent() {
  const table = useDataTable()

  if (table.error && !table.loading) {
    return (
      <ErrorState
        description={table.error.message}
        action={
          table.onRetry && (
            <Button variant="secondary" onClick={table.onRetry}>
              Retry
            </Button>
          )
        }
      />
    )
  }

  return (
    <div className="relative overflow-x-auto">
      <Table>
        <TableHead>
          <TableRow className="border-b border-line">
            {table.selectable && (
              <TableHeaderCell className="w-10">
                <Checkbox
                  checked={table.allSelected}
                  onCheckedChange={table.toggleAll}
                  aria-label="Select all"
                />
              </TableHeaderCell>
            )}
            {table.visibleColumns.map((column) => {
              return (
                <TableHeaderCell key={column.id} className={column.headerClassName}>
                  <DataTableHeader
                    column={column}
                    sort={table.sort}
                    direction={table.direction}
                    onSortChange={table.onSortChange}
                  />
                </TableHeaderCell>
              )
            })}
          </TableRow>
        </TableHead>
        <TableBody>
          {table.loading && !table.hasData && (
            <TableSkeleton
              rows={Math.min(table.size, 10)}
              columns={table.visibleColumns.length}
              leading={table.selectable ? 1 : 0}
            />
          )}
          {!table.loading && table.rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={table.visibleColumns.length + 1}>
                <EmptyState
                  icon={table.emptyIcon}
                  title={table.emptyTitle}
                  description={table.emptyDescription}
                />
              </TableCell>
            </TableRow>
          )}
          {table.rows.map((row) => {
            return (
              <TableRow
                key={row.id}
                onClick={row.onClick}
                className={dataTableRow({ selected: table.selected.has(row.id) })}>
                {table.selectable && (
                  <TableCell className="relative w-10">
                    {table.selected.has(row.id) ? (
                      <div className="absolute inset-y-0 left-0 w-0.5 bg-accent-surface" />
                    ) : null}
                    <Checkbox
                      checked={table.selected.has(row.id)}
                      onClick={(event) => {
                        return event.stopPropagation()
                      }}
                      onCheckedChange={() => {
                        return table.toggleRow(row.id)
                      }}
                      aria-label="Select row"
                    />
                  </TableCell>
                )}
                {table.visibleColumns.map((column) => {
                  return (
                    <TableCell key={column.id} className={column.className}>
                      {row.cells[column.id]}
                    </TableCell>
                  )
                })}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export function DataTableFooter() {
  const table = useDataTable()

  return (
    <TablePagination
      page={table.page}
      pages={table.pages}
      total={table.total}
      pageSize={table.size}
      selectedCount={table.selected.size}
      onPage={table.onPageChange}
      onPageSizeChange={(value) => {
        if (table.onPageSizeChange === undefined) return
        table.onPageSizeChange(Number(value))
      }}
    />
  )
}

export function DataTable<Row>(props: DataTableProps<Row>) {
  return (
    <DataTableRoot {...props}>
      <DataTableToolbar />
      <DataTableBulkActions />
      <DataTableContent />
      <DataTableFooter />
    </DataTableRoot>
  )
}
