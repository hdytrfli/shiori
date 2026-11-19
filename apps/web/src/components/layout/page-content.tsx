import * as React from "react"

import { cn } from "@/lib/format"

export function PageContent({
  tabs,
  children,
  className,
}: {
  tabs?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-8", className)}>
      {tabs}
      {children}
    </div>
  )
}
