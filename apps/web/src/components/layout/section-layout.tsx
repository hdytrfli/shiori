import * as React from "react"

import { Divider } from "@/components/tremor/divider"
import { Heading } from "@/components/ui"

/**
 * A settings-style section: descriptive side column and content column.
 * The split is 40/60 so labels never crowd the content.
 */
export function SectionLayout({
  title,
  description,
  actions,
  children,
  divider = true,
}: {
  title: string
  description: string
  actions?: React.ReactNode
  children: React.ReactNode
  divider?: boolean
}) {
  return (
    <React.Fragment>
      <section className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-5">
        <div className="md:col-span-2">
          <Heading title={title} excerpt={description} className="mb-0" />
          {actions && <div className="mt-4 flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
        <div className="min-w-0 md:col-span-3">{children}</div>
      </section>
      {divider && <Divider className="my-10" />}
    </React.Fragment>
  )
}
