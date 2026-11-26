import { ChevronDown, ChevronUp, Settings2 } from "lucide-react"
import * as React from "react"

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
import { states } from "@/lib/shared-styles"

import { DataTableFilter } from "./data-table-filter"
import { TablePopover } from "./table-popover"
import type { DataTableColumn, DataTableProps, SortDirection } from "./types"

function DataTableHeader<Row>({
  column,
  sort,
  direction,
  onSortChange,
}: {
  column: DataTableColumn<Row>
  sort: string
  direction: SortDirection
  onSortChange: (column: string) => void
}) {
  if (!column.sortable) return <span>{column.header}</span>
  const key = column.sortKey ?? column.id
  const active = sort === key
  return (
    <button
      type="button"
      onClick={() => {
        return onSortChange(key)
      }}
      className={cn(
        "-mx-1 inline-flex items-center gap-1 rounded px-1 py-0.5 text-ink transition",
        states.hover.surface,
      )}>
      {column.header}
      {active && direction === "asc" && <ChevronUp className="size-3.5" />}
      {active && direction === "desc" && <ChevronDown className="size-3.5" />}
    </button>
  )
}

function DataTableViewOptions<Row>({
  columns,
  visible,
  onChange,
  onReset,
}: {
  columns: DataTableColumn<Row>[]
  visible: Record<string, boolean>
  onChange: (id: string) => void
  onReset: () => void
}) {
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
          <Settings2 className="" />
        </Button>
      }
      actions={
        <React.Fragment>
          <Button variant="ghost" size="sm" onClick={onReset}>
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
        {columns.map((column) => (
          <label
            key={column.id}
            className={cn(
              "flex cursor-pointer items-center gap-2 rounded py-1.5 pr-1 pl-2 text-sm text-ink",
              states.hover.surface,
            )}>
            <Checkbox
              checked={visible[column.id] ?? true}
              onCheckedChange={() => {
                return onChange(column.id)
              }}
            />
            <span>{column.header}</span>
          </label>
        ))}
      </div>
    </TablePopover>
  )
}

export function DataTable<Row>({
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
}: DataTableProps<Row>) {
  const [visibility, setVisibility] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    for (const column of columns) {
      initial[column.id] = !column.hiddenByDefault
    }
    return initial
  })

  const visibleColumns = React.useMemo(() => {
    return columns.filter((column) => {
      return visibility[column.id] ?? true
    })
  }, [columns, visibility])
  const items = data?.items ?? []
  const allSelected =
    items.length > 0 &&
    items.every((row) => {
      const id = getRowId(row)
      return selected.has(id)
    })

  const toggleAll = () => {
    if (!onSelectedChange) return
    if (allSelected) {
      onSelectedChange(new Set())
      return
    }
    onSelectedChange(
      new Set(
        items.map((row) => {
          return getRowId(row)
        }),
      ),
    )
  }

  const toggleRow = (id: string) => {
    if (!onSelectedChange) return
    const next = new Set(selected)
    if (next.has(id)) {
      next.delete(id)
    } else {
      next.add(id)
    }
    onSelectedChange(next)
  }

  const toggleVisibility = (id: string) => {
    setVisibility((current) => {
      return { ...current, [id]: !(current[id] ?? true) }
    })
  }

  const resetVisibility = () => {
    const next: Record<string, boolean> = {}
    for (const column of columns) {
      next[column.id] = !column.hiddenByDefault
    }
    setVisibility(next)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex w-full flex-col gap-2 sm:w-fit sm:flex-row sm:items-center">
          {filters.map((filter) => (
            <DataTableFilter key={filter.id} filter={filter} />
          ))}
          <div className="relative w-full sm:w-64">
            <Input
              type="search"
              value={search}
              onChange={(event) => {
                return onSearchChange(event.target.value)
              }}
              onClear={() => {
                return onSearchChange("")
              }}
              placeholder={searchPlaceholder}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          {toolbarActions}
          <DataTableViewOptions
            columns={columns}
            visible={visibility}
            onChange={toggleVisibility}
            onReset={resetVisibility}
          />
        </div>
      </div>

      {error && !loading && (
        <ErrorState
          description={error.message}
          action={
            onRetry && (
              <Button variant="secondary" onClick={onRetry}>
                Retry
              </Button>
            )
          }
        />
      )}

      {selected.size > 0 && bulkActions.length > 0 && (
        <CommandBar open>
          <CommandBarBar>
            <CommandBarValue>{selected.size} selected</CommandBarValue>
            {bulkActions.map((action) => (
              <React.Fragment key={action.label}>
                <CommandBarSeperator />
                <CommandBarCommand
                  label={action.label}
                  action={action.onAction}
                  shortcut={{ shortcut: action.shortcut }}
                  disabled={action.disabled}
                />
              </React.Fragment>
            ))}
            <CommandBarSeperator />
            <CommandBarCommand
              label="Clear"
              action={() => {
                return onSelectedChange?.(new Set())
              }}
              shortcut={{ shortcut: "Escape", label: "esc" }}
            />
          </CommandBarBar>
        </CommandBar>
      )}

      {!error && (
        <div className="relative overflow-x-auto">
          <Table>
            <TableHead>
              <TableRow className="border-b border-line">
                {onSelectedChange && (
                  <TableHeaderCell className="w-10">
                    <Checkbox
                      checked={allSelected}
                      onCheckedChange={toggleAll}
                      aria-label="Select all"
                    />
                  </TableHeaderCell>
                )}
                {visibleColumns.map((column) => (
                  <TableHeaderCell key={column.id} className={column.headerClassName}>
                    <DataTableHeader
                      column={column}
                      sort={sort}
                      direction={direction}
                      onSortChange={onSortChange}
                    />
                  </TableHeaderCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading && !data && (
                <TableSkeleton
                  rows={Math.min(size, 10)}
                  columns={visibleColumns.length}
                  leading={onSelectedChange ? 1 : 0}
                />
              )}
              {!loading && items.length === 0 && (
                <TableRow>
                  <TableCell colSpan={visibleColumns.length + 1}>
                    <EmptyState
                      icon={emptyIcon}
                      title={emptyTitle}
                      description={emptyDescription}
                    />
                  </TableCell>
                </TableRow>
              )}
              {items.map((row) => {
                const id = getRowId(row)
                return (
                  <TableRow
                    key={id}
                    onClick={() => {
                      return onRowClick?.(row)
                    }}
                    className={cn(
                      cn("cursor-pointer", states.hover.surface),
                      selected.has(id) && "bg-surface-muted",
                    )}>
                    {onSelectedChange && (
                      <TableCell className="relative w-10">
                        {selected.has(id) ? (
                          <div className="absolute inset-y-0 left-0 w-0.5 bg-ink" />
                        ) : null}
                        <Checkbox
                          checked={selected.has(id)}
                          onClick={(event) => {
                            return event.stopPropagation()
                          }}
                          onCheckedChange={() => {
                            return toggleRow(id)
                          }}
                          aria-label="Select row"
                        />
                      </TableCell>
                    )}
                    {visibleColumns.map((column) => (
                      <TableCell key={column.id} className={column.className}>
                        {column.cell(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      )}

      <TablePagination
        page={page}
        pages={data?.pages ?? 1}
        total={data?.total ?? 0}
        pageSize={size}
        selectedCount={selected.size}
        onPage={onPageChange}
        onPageSizeChange={(value) => {
          return onPageSizeChange(Number(value))
        }}
      />
    </div>
  )
}
