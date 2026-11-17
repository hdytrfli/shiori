import { BOOK_STATUS_LABELS, type BookStatus } from "@shiori/shared"
import * as React from "react"

import { Badge } from "@/components/tremor/badge"

const statusVariant: Record<BookStatus, "success" | "default" | "error" | "neutral"> = {
  available: "success",
  borrowed: "default",
  lost: "error",
  archived: "neutral",
}

export function StatusBadge({
  status,
  type = "solid",
}: {
  status: BookStatus
  type?: "solid" | "dot"
}) {
  return (
    <Badge variant={statusVariant[status]} type={type}>
      {BOOK_STATUS_LABELS[status]}
    </Badge>
  )
}
