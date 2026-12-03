import * as React from "react"

import { Heading } from "@/components/foundations/heading"
import { PageContent } from "@/components/layout/page-content"
import { cn } from "@/lib/format"

export function PageRoot({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("py-10", className)}>
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 [&>div]:mb-0">{children}</div>
    </div>
  )
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string
  title: string
  description?: string
  actions?: React.ReactNode
}) {
  return (
    <Heading size="page" label={eyebrow} title={title} excerpt={description} actions={actions} />
  )
}

export function PageLayout({
  eyebrow,
  title,
  description,
  actions,
  tabs,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  actions?: React.ReactNode
  tabs?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <PageRoot>
      <PageHeader eyebrow={eyebrow} title={title} description={description} actions={actions} />
      <PageContent tabs={tabs}>{children}</PageContent>
    </PageRoot>
  )
}
