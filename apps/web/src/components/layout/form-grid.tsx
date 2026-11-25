import * as React from "react"

import { cn } from "@/lib/format"

export function FormGrid({
  columns = 2,
  className,
  children,
}: {
  columns?: 1 | 2
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("grid gap-4", columns === 2 && "sm:grid-cols-2", className)}>{children}</div>
  )
}
