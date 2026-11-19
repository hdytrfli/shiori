import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"

type InfoListLayout = "rows" | "grid"

const infoList = tv({
  slots: {
    root: "w-full",
    item: "grid gap-1",
    label: "text-xs text-ink-muted",
    value: "min-w-0 text-sm break-words text-ink",
  },
  variants: {
    layout: {
      rows: {
        item: "py-3 sm:grid-cols-3 sm:gap-6",
        value: "sm:col-span-2",
      },
      grid: {
        root: "grid gap-x-8 gap-y-5",
      },
    },
    columns: {
      2: { root: "sm:grid-cols-2" },
      3: { root: "sm:grid-cols-2 lg:grid-cols-3" },
    },
  },
  defaultVariants: { layout: "rows", columns: 2 },
})

const InfoListContext = React.createContext<InfoListLayout>("rows")

export function InfoList({
  layout = "rows",
  columns = 2,
  divided = true,
  className,
  children,
}: {
  layout?: InfoListLayout
  columns?: 2 | 3
  divided?: boolean
  className?: string
  children: React.ReactNode
}) {
  const styles = infoList({ layout, columns })
  const root = cn(styles.root(), layout === "rows" && divided && "divide-y divide-line", className)

  return (
    <InfoListContext.Provider value={layout}>
      <dl className={root}>{children}</dl>
    </InfoListContext.Provider>
  )
}

export function InfoListItem({
  label,
  children,
  className,
}: {
  label: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  const layout = React.useContext(InfoListContext)
  const styles = infoList({ layout })

  return (
    <div className={styles.item({ class: className })}>
      <dt className={styles.label()}>{label}</dt>
      <dd className={styles.value()}>{children}</dd>
    </div>
  )
}
