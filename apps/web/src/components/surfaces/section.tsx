import * as React from "react"
import { tv } from "tailwind-variants"

import { Heading } from "@/components/foundations/heading"
import { cn } from "@/lib/format"

const sectionBody = tv({
  base: "min-w-0",
  variants: {
    split: {
      true: "md:col-span-3",
    },
  },
  defaultVariants: {
    split: true,
  },
})

const SectionContext = React.createContext(true)

export function SectionRoot({
  split = true,
  className,
  children,
}: {
  split?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className={cn(split && "grid min-w-0 grid-cols-1 gap-8 md:grid-cols-5", className)}>
      <SectionContext.Provider value={split}>{children}</SectionContext.Provider>
    </section>
  )
}

export function SectionHeader({
  title,
  description,
  actions,
}: {
  title: string
  description: string
  actions?: React.ReactNode
}) {
  const split = React.useContext(SectionContext)

  if (!split) {
    return <Heading title={title} excerpt={description} actions={actions} />
  }

  return (
    <div className="flex flex-col gap-4 md:col-span-2 [&>div]:mb-0">
      <Heading title={title} excerpt={description} />
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function SectionBody({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const split = React.useContext(SectionContext)

  return <div className={sectionBody({ split, class: className })}>{children}</div>
}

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
  return (
    <SectionRoot split={splitLayout}>
      <SectionHeader title={title} description={description} actions={actions} />
      <SectionBody>{children}</SectionBody>
    </SectionRoot>
  )
}
