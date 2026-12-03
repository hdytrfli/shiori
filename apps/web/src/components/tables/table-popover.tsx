import * as React from "react"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/overlays/popover"
import { cn } from "@/lib/format"

export function TablePopoverRoot({
  children,
  open,
  onOpenChange,
}: {
  children: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      {children}
    </Popover>
  )
}

export function TablePopoverTrigger({ children }: { children: React.ReactElement }) {
  return <PopoverTrigger asChild>{children}</PopoverTrigger>
}

export function TablePopoverContent({
  children,
  align = "start",
  className,
}: {
  children: React.ReactNode
  align?: "start" | "center" | "end"
  className?: string
}) {
  return (
    <PopoverContent
      align={align}
      sideOffset={7}
      className={cn("flex max-h-60 flex-col overflow-hidden p-1.5", className)}>
      {children}
    </PopoverContent>
  )
}

export function TablePopoverLabel({ children }: { children: React.ReactNode }) {
  return <div className="shiori-menu-label shrink-0">{children}</div>
}

export function TablePopoverBody({ children }: { children: React.ReactNode }) {
  return <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
}

export function TablePopoverActions({ children }: { children: React.ReactNode }) {
  return (
    <div className="shiori-overlay-footer -mx-1.5 mt-1.5 -mb-1.5 flex shrink-0 items-center gap-2">
      {children}
    </div>
  )
}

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
    <TablePopoverRoot>
      <TablePopoverTrigger>{trigger}</TablePopoverTrigger>
      <TablePopoverContent align={align} className={className}>
        {label && <TablePopoverLabel>{label}</TablePopoverLabel>}
        <TablePopoverBody>{children}</TablePopoverBody>
        {actions && <TablePopoverActions>{actions}</TablePopoverActions>}
      </TablePopoverContent>
    </TablePopoverRoot>
  )
}
