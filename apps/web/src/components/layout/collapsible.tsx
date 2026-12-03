import * as React from "react"

import { cn } from "@/lib/format"

export function Collapsible({
  open,
  className,
  contentClassName,
  children,
}: {
  open: boolean
  className?: string
  contentClassName?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("shiori-collapse", className)} data-open={open ? "true" : "false"}>
      <div className="overflow-hidden">
        <div className={contentClassName} inert={!open} aria-hidden={!open}>
          {children}
        </div>
      </div>
    </div>
  )
}
