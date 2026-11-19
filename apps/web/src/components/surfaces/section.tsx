import * as React from "react"

import { Heading } from "@/components/foundations/heading"

/**
 * A settings-style section with a descriptive side column.
 * The split is 40/60 so labels never crowd the content.
 */
export function Section({
  title,
  description,
  actions,
  children,
  splitLayout = true,
}: {
  title: string
  description: string
  actions?: React.ReactNode
  children: React.ReactNode
  splitLayout?: boolean
}) {
  if (!splitLayout) {
    return (
      <section>
        <Heading title={title} excerpt={description} actions={actions} />
        <div className="min-w-0">{children}</div>
      </section>
    )
  }

  return (
    <section className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-5">
      <div className="md:col-span-2">
        <Heading title={title} excerpt={description} className="mb-0" />
        {actions && <div className="mt-4 flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      <div className="min-w-0 md:col-span-3">{children}</div>
    </section>
  )
}
