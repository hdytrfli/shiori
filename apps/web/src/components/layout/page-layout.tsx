import * as React from "react"

import { Heading } from "@/components/foundations/heading"
import { PageContent } from "@/components/layout/page-content"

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
    <div className="py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <Heading
          size="page"
          label={eyebrow}
          title={title}
          excerpt={description}
          actions={actions}
          className="mb-0"
        />
        <PageContent tabs={tabs}>{children}</PageContent>
      </div>
    </div>
  )
}
