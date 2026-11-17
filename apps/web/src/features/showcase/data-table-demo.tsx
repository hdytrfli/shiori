import type { Paginated, SortDirection } from "@shiori/shared"
import { Plus } from "lucide-react"
import * as React from "react"

import { DataTable } from "@/components/data-table/data-table"
import type { DataTableColumn } from "@/components/data-table/types"
import { Avatar, Badge, Button } from "@/components/ui"
import { useToast } from "@/hooks/use-toast"

type DemoStatus = "active" | "pending" | "archived"
type DemoRole = "Admin" | "Reviewer" | "Member"

interface DemoRow {
  id: string
  name: string
  email: string
  role: DemoRole
  status: DemoStatus
}

const rows: DemoRow[] = [
  { id: "1", name: "Ada Lovelace", email: "ada@example.com", role: "Admin", status: "active" },
  { id: "2", name: "Grace Hopper", email: "grace@example.com", role: "Reviewer", status: "active" },
  {
    id: "3",
    name: "Katherine Johnson",
    email: "katherine@example.com",
    role: "Member",
    status: "pending",
  },
  {
    id: "4",
    name: "Margaret Hamilton",
    email: "margaret@example.com",
    role: "Admin",
    status: "active",
  },
  {
    id: "5",
    name: "Radia Perlman",
    email: "radia@example.com",
    role: "Member",
    status: "archived",
  },
]

const statusOptions = [
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "archived", label: "Archived" },
]

const statusVariant: Record<DemoStatus, "success" | "warning" | "neutral"> = {
  active: "success",
  pending: "warning",
  archived: "neutral",
}

const statusLabel: Record<DemoStatus, string> = {
  active: "Active",
  pending: "Pending",
  archived: "Archived",
}

const columns: DataTableColumn<DemoRow>[] = [
  {
    id: "name",
    header: "Member",
    sortable: true,
    cell: (row) => (
      <div className="flex items-center gap-3">
        <Avatar name={row.name} />
        <span className="font-medium text-ink">{row.name}</span>
      </div>
    ),
  },
  {
    id: "email",
    header: "Email",
    sortable: true,
    cell: (row) => {
      return row.email
    },
  },
  {
    id: "role",
    header: "Role",
    sortable: true,
    cell: (row) => <Badge variant="neutral">{row.role}</Badge>,
  },
  {
    id: "status",
    header: "Status",
    sortable: true,
    cell: (row) => (
      <Badge variant={statusVariant[row.status]} type="dot">
        {statusLabel[row.status]}
      </Badge>
    ),
  },
]

export function DataTableDemo() {
  const toast = useToast()
  const [search, setSearch] = React.useState("")
  const [statuses, setStatuses] = React.useState<string[]>([])
  const [sort, setSort] = React.useState("name")
  const [direction, setDirection] = React.useState<SortDirection>("asc")
  const [page, setPage] = React.useState(0)
  const [size, setSize] = React.useState(10)
  const [selected, setSelected] = React.useState<Set<string>>(new Set())

  const items = React.useMemo(() => {
    const query = search.trim().toLowerCase()
    let result = rows.filter((row) => {
      if (!query) return true
      return row.name.toLowerCase().includes(query) || row.email.toLowerCase().includes(query)
    })
    if (statuses.length > 0)
      result = result.filter((row) => {
        return statuses.includes(row.status)
      })
    const key: "name" | "email" | "role" | "status" =
      sort === "email" || sort === "role" || sort === "status" ? sort : "name"
    return result.toSorted((left, right) => {
      const compared = left[key].localeCompare(right[key])
      return direction === "asc" ? compared : -compared
    })
  }, [search, statuses, sort, direction])

  const data: Paginated<DemoRow> = {
    items,
    total: items.length,
    page: page + 1,
    pageSize: size,
    pages: Math.max(1, Math.ceil(items.length / size)),
  }

  return (
    <DataTable
      data={data}
      columns={columns}
      getRowId={(row) => {
        return row.id
      }}
      loading={false}
      search={search}
      searchPlaceholder="Search member or email…"
      onSearchChange={(value) => {
        setSearch(value)
        setPage(0)
        setSelected(new Set())
      }}
      filters={[
        {
          id: "status",
          label: "Status",
          options: statusOptions,
          value: statuses,
          onChange: (value) => {
            setStatuses(value)
            setPage(0)
            setSelected(new Set())
          },
        },
      ]}
      sort={sort}
      direction={direction}
      onSortChange={(column) => {
        if (sort !== column) {
          setSort(column)
          setDirection("asc")
        } else if (direction === "asc") {
          setDirection("desc")
        } else {
          setSort("")
          setDirection("desc")
        }
        setPage(0)
      }}
      page={page}
      size={size}
      onPageChange={(next) => {
        setPage(next)
        setSelected(new Set())
      }}
      onPageSizeChange={(next) => {
        setSize(next)
        setPage(0)
        setSelected(new Set())
      }}
      selected={selected}
      onSelectedChange={setSelected}
      toolbarActions={
        <Button
          onClick={() => {
            return toast({
              title: "Demo action",
              description: "Connect the table toolbar to your own API.",
              tone: "info",
            })
          }}>
          <Plus className="size-4" />
          Add member
        </Button>
      }
      bulkActions={[
        {
          label: "Delete",
          shortcut: "d",
          onAction: () => {
            setSelected(new Set())
            toast({
              title: "Demo selection cleared",
              description: "No rows are selected in the demo table.",
              tone: "success",
            })
          },
        },
      ]}
      emptyTitle="No members found"
      emptyDescription="Try changing the filters or clearing the search."
    />
  )
}
