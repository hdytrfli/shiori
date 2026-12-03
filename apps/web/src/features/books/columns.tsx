import type { Book } from "@shiori/shared"
import * as React from "react"

import { Rating } from "@/components/controls/rating"
import type { DataTableColumn } from "@/components/tables/types"
import { StatusBadge } from "@/features/books/status-badge"

export function bookColumns({
  formatDate,
}: {
  formatDate: (value: string | Date) => string
}): DataTableColumn<Book>[] {
  return [
    {
      id: "title",
      header: "Title",
      sortable: true,
      cell: (book) => <span className="font-medium text-ink">{book.title}</span>,
    },
    {
      id: "author",
      header: "Author",
      sortable: true,
      cell: (book) => {
        return book.author
      },
    },
    {
      id: "status",
      header: "Status",
      sortable: true,
      cell: (book) => <StatusBadge status={book.status} type="dot" />,
    },
    {
      id: "publishedYear",
      header: "Published",
      sortable: true,
      cell: (book) => <span className="tabular-nums">{book.publishedYear ?? "—"}</span>,
    },
    {
      id: "rating",
      header: "Rating",
      hiddenByDefault: true,
      sortable: true,
      cell: (book) => {
        return book.rating > 0 ? (
          <Rating value={book.rating} />
        ) : (
          <span className="text-ink-muted">—</span>
        )
      },
    },
    {
      id: "updatedAt",
      header: "Last updated",
      sortable: true,
      cell: (book) => (
        <span className="text-sm whitespace-nowrap text-ink-muted tabular-nums">
          {formatDate(book.updatedAt)}
        </span>
      ),
    },
  ]
}
