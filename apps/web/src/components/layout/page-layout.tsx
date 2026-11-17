import * as React from "react"

import { Heading } from "@/components/ui"
import { cn } from "@/lib/format"

export function PageLayout({
  eyebrow,
  title,
  description,
  actions,
  tabs,
  maxWidth = "full",
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  actions?: React.ReactNode
  tabs?: React.ReactNode
  maxWidth?: "full" | "narrow"
  children: React.ReactNode
}) {
  return (
    <div>
      <Heading size="page" label={eyebrow} title={title} excerpt={description} actions={actions} />
      <div className={cn({ "max-w-5xl": maxWidth === "narrow" })}>
        {tabs && <div className="mb-8">{tabs}</div>}
        <div className={tabs ? "" : "space-y-10"}>{children}</div>
      </div>
    </div>
  )
}
