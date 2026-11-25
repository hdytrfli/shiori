import * as React from "react"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/overlays/popover"
import { cn } from "@/lib/format"

export function TablePopover({
  trigger,
  label,
  children,
  actions,
  align = "start",
  className,
}: {
  trigger: React.ReactElement
  label?: string
  children: React.ReactNode
  actions?: React.ReactNode
  align?: "start" | "center" | "end"
  className?: string
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent
        align={align}
        sideOffset={7}
        className={cn("flex max-h-60 flex-col overflow-hidden p-1.5", className)}>
        {label && (
          <div className="shrink-0 px-2 py-2 text-xs font-medium tracking-wide text-ink-muted">
            {label}
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {actions && (
          <div className="-mx-1.5 mt-1.5 -mb-1.5 flex shrink-0 items-center gap-2 rounded-b-lg border-t border-line bg-surface-muted px-3 py-2">
            {actions}
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}
