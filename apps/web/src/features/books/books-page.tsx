import {
  BOOK_SORTS,
  BOOK_STATUSES,
  BOOK_STATUS_LABELS,
  DEFAULT_PAGE_SIZE,
  type Book,
  type BookSort,
  type CreateBookInput,
} from "@shiori/shared"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { BookOpen, Plus } from "lucide-react"
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs"
import * as React from "react"

import { DataTable } from "@/components/data-table/data-table"
import { PageLayout } from "@/components/layout/page-layout"
import { Button } from "@/components/ui"
import { BookSheet } from "@/features/books/book-sheet"
import { bookColumns } from "@/features/books/columns"
import { useDateFormat } from "@/hooks/use-date-format"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"
import { parseAsCommaList } from "@/lib/nuqs"

function toSort(value: string): BookSort | "none" {
  if (value === "none") return "none"
  const isSort = (BOOK_SORTS as readonly string[]).includes(value)
  if (isSort) return value as BookSort
  return "updatedAt"
}

export function BooksPage() {
  const toast = useToast()
  const { formatDate } = useDateFormat()
  const queryClient = useQueryClient()
  const [query, setQuery] = useQueryStates(
    {
      keyword: parseAsString.withDefault(""),
      status: parseAsCommaList(),
      sort: parseAsString.withDefault("updatedAt"),
      dir: parseAsString.withDefault("desc"),
      page: parseAsInteger.withDefault(1),
      size: parseAsInteger.withDefault(DEFAULT_PAGE_SIZE),
    },
    { history: "replace", scroll: false },
  )
  const deferredSearch = React.useDeferredValue(query.keyword)
  const sort = toSort(query.sort)
  const direction = query.dir === "asc" ? "asc" : "desc"
  const statuses = query.status.filter((value): value is Book["status"] => {
    return (BOOK_STATUSES as readonly string[]).includes(value)
  })
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<Book | null>(null)

  const booksQuery = useQuery({
    queryKey: ["books", deferredSearch, statuses, sort, direction, query.page, query.size],
    queryFn: () => {
      return api.books.page({
        keyword: deferredSearch,
        status: statuses,
        sort,
        direction,
        page: query.page,
        size: query.size,
      })
    },
    placeholderData: (previous) => {
      return previous
    },
  })

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ["books"] })
    void queryClient.invalidateQueries({ queryKey: ["book-stats"] })
    void queryClient.invalidateQueries({ queryKey: ["logs"] })
  }

  const save = useMutation({
    mutationFn: (input: CreateBookInput) => {
      if (editing) return api.books.update(editing.id, input)
      return api.books.create(input)
    },
    onSuccess: () => {
      setSheetOpen(false)
      setEditing(null)
      invalidate()
      toast({
        title: editing ? "Book updated" : "Book added",
        description: "The catalog reflects your changes.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({ title: "Could not save book", description: error.message, tone: "error" })
    },
  })

  const remove = useMutation({
    mutationFn: (id: string) => {
      return api.books.delete(id)
    },
    onSuccess: () => {
      setSelected(new Set())
      setSheetOpen(false)
      setEditing(null)
      invalidate()
      toast({
        title: "Book deleted",
        description: "The record was removed from the catalog.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({ title: "Could not delete book", description: error.message, tone: "error" })
    },
  })

  const removeMany = useMutation({
    mutationFn: (ids: string[]) => {
      return Promise.all(
        ids.map((id) => {
          return api.books.delete(id)
        }),
      )
    },
    onSuccess: () => {
      setSelected(new Set())
      invalidate()
      toast({
        title: "Selected books deleted",
        description: "The selected records were removed from the catalog.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({ title: "Could not delete books", description: error.message, tone: "error" })
    },
  })

  const columns = bookColumns({ formatDate })

  const updateSort = (column: string) => {
    if (sort !== column) void setQuery({ sort: column, dir: "asc", page: 1 })
    else if (direction === "asc") void setQuery({ dir: "desc", page: 1 })
    else void setQuery({ sort: "none", dir: "desc", page: 1 })
    setSelected(new Set())
  }

  return (
    <PageLayout
      eyebrow="Catalog"
      title="Every book, in one place."
      description="Search by title, author, or ISBN, filter by status, and open a row to edit it. Search, sorting, and pagination stay in the URL.">
      <DataTable
        data={booksQuery.data}
        columns={columns}
        getRowId={(book) => {
          return book.id
        }}
        loading={booksQuery.isLoading}
        error={booksQuery.error}
        onRetry={() => {
          return void booksQuery.refetch()
        }}
        search={query.keyword}
        searchPlaceholder="Search title, author, ISBN…"
        onSearchChange={(value) => {
          void setQuery({ keyword: value, page: 1 })
          setSelected(new Set())
        }}
        filters={[
          {
            id: "status",
            label: "Status",
            options: BOOK_STATUSES.map((status) => {
              return {
                value: status,
                label: BOOK_STATUS_LABELS[status],
              }
            }),
            value: statuses,
            onChange: (value) => {
              void setQuery({ status: value, page: 1 })
              setSelected(new Set())
            },
          },
        ]}
        sort={sort}
        direction={direction}
        onSortChange={updateSort}
        page={query.page - 1}
        size={query.size}
        onPageChange={(page) => {
          void setQuery({ page: page + 1 })
          setSelected(new Set())
        }}
        onPageSizeChange={(size) => {
          void setQuery({ size, page: 1 })
          setSelected(new Set())
        }}
        selected={selected}
        onSelectedChange={setSelected}
        onRowClick={(book) => {
          setEditing(book)
          setSheetOpen(true)
        }}
        toolbarActions={
          <Button
            onClick={() => {
              setEditing(null)
              setSheetOpen(true)
            }}>
            <Plus className="size-4" />
            Add book
          </Button>
        }
        bulkActions={[
          {
            label: "Delete",
            shortcut: "d",
            disabled: removeMany.isPending,
            onAction: () => {
              const confirmed = window.confirm("Delete " + selected.size + " selected book(s)?")
              if (!confirmed) return
              removeMany.mutate([...selected])
            },
          },
        ]}
        emptyIcon={BookOpen}
        emptyTitle="No books found"
        emptyDescription="Try changing the filters or add the first book."
      />

      <BookSheet
        open={sheetOpen}
        onOpenChange={(open) => {
          setSheetOpen(open)
          if (!open) setEditing(null)
        }}
        book={editing}
        pending={save.isPending}
        deleting={remove.isPending}
        onDelete={
          editing
            ? () => {
                const confirmed = window.confirm("Delete “" + editing.title + "”?")
                if (confirmed) remove.mutate(editing.id)
              }
            : undefined
        }
        onSubmit={(input) => {
          return save.mutate(input)
        }}
      />
    </PageLayout>
  )
}
