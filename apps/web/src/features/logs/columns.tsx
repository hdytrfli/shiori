import { LOG_LEVEL_LABELS, type LogLevel, type LogRow } from "@shiori/shared"
import * as React from "react"

import type { DataTableColumn } from "@/components/data-table/types"
import { Badge } from "@/components/ui"

const levelVariant: Record<LogLevel, "neutral" | "info" | "warning" | "error"> = {
  DEBUG: "neutral",
  INFO: "info",
  WARNING: "warning",
  ERROR: "error",
}

function previewMessage(message: string): string {
  const line = message.split("\n")[0] ?? message
  if (line.length > 160) return line.slice(0, 160) + "…"
  return line
}

export function logColumns({
  formatDateTime,
}: {
  formatDateTime: (value: string | Date) => string
}): DataTableColumn<LogRow>[] {
  return [
    {
      id: "createdAt",
      header: "Time",
      cell: (log) => (
        <span className="text-sm whitespace-nowrap text-ink-muted">
          {formatDateTime(log.createdAt)}
        </span>
      ),
    },
    {
      id: "level",
      header: "Level",
      cell: (log) => (
        <Badge variant={levelVariant[log.level]} type="dot">
          {LOG_LEVEL_LABELS[log.level]}
        </Badge>
      ),
    },
    {
      id: "source",
      header: "Source",
      cell: (log) => <span className="font-mono text-sm text-ink-muted">{log.source}</span>,
    },
    {
      id: "actor",
      header: "Actor",
      cell: (log) => <span className="text-sm text-ink-muted">{log.actor ?? "system"}</span>,
    },
    {
      id: "message",
      header: "Message",
      cell: (log) => (
        <span className="block max-w-2xl truncate text-sm text-ink" title={log.message}>
          {previewMessage(log.message)}
        </span>
      ),
    },
  ]
}
