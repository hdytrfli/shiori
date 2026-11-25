import { BOOK_STATUS_LABELS, type BookStatus } from "@shiori/shared"
import * as React from "react"

import { Badge } from "@/components/display/badge"

const statusVariant: Record<BookStatus, "success" | "info" | "error" | "neutral"> = {
  available: "success",
  borrowed: "info",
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
    <Badge
      variant={statusVariant[status]}
      type={type}
      dotClassName={status === "archived" ? "bg-subtle" : undefined}>
      {BOOK_STATUS_LABELS[status]}
    </Badge>
  )
}
