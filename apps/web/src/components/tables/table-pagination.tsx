import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { GroupWrapper } from "@/components/controls/group-wrapper"
import { DropdownSelect } from "@/components/forms/dropdown-select"

export function TablePaginationRoot({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-3">{children}</div>
}

export function TablePaginationSummary({
  selectedCount = 0,
  total,
  page,
  pageSize,
}: {
  selectedCount?: number
  total: number
  page: number
  pageSize: number
}) {
  const first = total === 0 ? 0 : page * pageSize + 1
  const last = Math.min(total, (page + 1) * pageSize)

  return (
    <p className="text-xs text-ink-muted tabular-nums">
      {selectedCount} of {total} row(s) selected.
      <span className="ml-4 hidden sm:inline">
        Showing{" "}
        <span className="font-medium text-ink">
          {first}-{last}
        </span>{" "}
        of <span className="font-medium text-ink">{total}</span>
      </span>
    </p>
  )
}

export function TablePaginationSize({
  pageSize,
  onPageSizeChange,
}: {
  pageSize: number
  onPageSizeChange: (value: string) => void
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs text-ink-muted">Rows</span>
      <DropdownSelect
        value={String(pageSize)}
        onChange={onPageSizeChange}
        className="w-20"
        options={[10, 20, 50, 100].map((value) => {
          return {
            value: String(value),
            label: String(value),
          }
        })}
      />
    </div>
  )
}

export function TablePaginationControls({
  page,
  pages,
  onPage,
}: {
  page: number
  pages: number
  onPage: (page: number) => void
}) {
  const buttons = [
    {
      icon: ChevronsLeft,
      onClick: () => {
        return onPage(0)
      },
      disabled: page === 0,
      label: "First page",
    },
    {
      icon: ChevronLeft,
      onClick: () => {
        return onPage(Math.max(0, page - 1))
      },
      disabled: page === 0,
      label: "Previous page",
    },
    {
      icon: ChevronRight,
      onClick: () => {
        return onPage(Math.min(pages - 1, page + 1))
      },
      disabled: page >= pages - 1,
      label: "Next page",
    },
    {
      icon: ChevronsRight,
      onClick: () => {
        return onPage(pages - 1)
      },
      disabled: page >= pages - 1,
      label: "Last page",
    },
  ]

  return (
    <GroupWrapper>
      {buttons.map((button) => {
        return (
          <Button
            key={button.label}
            variant="secondary"
            shape="icon"
            tooltip={button.label}
            onClick={button.onClick}
            disabled={button.disabled}>
            <button.icon className="shrink-0" aria-hidden="true" />
          </Button>
        )
      })}
    </GroupWrapper>
  )
}

export function TablePagination({
  page,
  pages,
  total,
  pageSize,
  selectedCount = 0,
  onPage,
  onPageSizeChange,
}: {
  page: number
  pages: number
  total: number
  pageSize: number
  selectedCount?: number
  onPage: (page: number) => void
  onPageSizeChange?: (value: string) => void
}) {
  return (
    <TablePaginationRoot>
      <TablePaginationSummary
        selectedCount={selectedCount}
        total={total}
        page={page}
        pageSize={pageSize}
      />
      <div className="flex items-center gap-4">
        {onPageSizeChange && (
          <TablePaginationSize pageSize={pageSize} onPageSizeChange={onPageSizeChange} />
        )}
        <TablePaginationControls page={page} pages={pages} onPage={onPage} />
      </div>
    </TablePaginationRoot>
  )
}
