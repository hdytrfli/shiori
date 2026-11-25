import * as React from "react"

export type SortDirection = "asc" | "desc"

export interface Paginated<Row> {
  items: Row[]
  total: number
  page: number
  pageSize: number
  pages: number
}

export interface DataTableColumn<Row> {
  id: string
  header: string
  cell: (row: Row) => React.ReactNode
  sortable?: boolean
  sortKey?: string
  className?: string
  headerClassName?: string
  hiddenByDefault?: boolean
}

export interface DataTableFilterOption {
  value: string
  label: string
  icon?: React.ReactNode
  group?: string
}

export interface DataTableFilterConfig {
  id: string
  label: string
  options: DataTableFilterOption[]
  value: string[]
  onChange: (value: string[]) => void
}

export interface DataTableBulkAction {
  label: string
  shortcut: string
  onAction: () => void
  disabled?: boolean
}

export interface DataTableDataProps<Row> {
  data: Paginated<Row> | undefined
  columns: DataTableColumn<Row>[]
  getRowId: (row: Row) => string
  loading: boolean
  error?: Error | null
  onRetry?: () => void
  emptyIcon?: React.ElementType
}

export interface DataTableQueryProps {
  search: string
  searchPlaceholder?: string
  filters?: DataTableFilterConfig[]
  sort: string
  direction: SortDirection
  page: number
  size: number
}

export interface DataTableQueryActions {
  onSearchChange: (value: string) => void
  onSortChange: (column: string) => void
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

export interface DataTableSelectionProps {
  selected?: Set<string>
  onSelectedChange?: (selected: Set<string>) => void
}

export interface DataTableChromeProps<Row> {
  onRowClick?: (row: Row) => void
  toolbarActions?: React.ReactNode
  bulkActions?: DataTableBulkAction[]
  emptyTitle?: string
  emptyDescription?: string
}

export interface DataTableProps<Row>
  extends
    DataTableDataProps<Row>,
    DataTableQueryProps,
    DataTableQueryActions,
    DataTableSelectionProps,
    DataTableChromeProps<Row> {}
