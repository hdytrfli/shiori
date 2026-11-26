import * as React from "react"

import { cn } from "@/lib/format"

export function FormGrid({
  columns = 2,
  className,
  children,
}: {
  columns?: number
  className?: string
  children: React.ReactNode
}) {
  const style = { "--column-size": columns } as React.CSSProperties

  return (
    <div
      style={style}
      className={cn(
        "grid gap-4 sm:grid-cols-[repeat(var(--column-size),minmax(0,1fr))]",
        className,
      )}>
      {children}
    </div>
  )
}
