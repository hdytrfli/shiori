import * as React from "react"
import { tv } from "tailwind-variants"

const emptyState = tv({
  slots: {
    root: "flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-line bg-surface px-6 py-16 text-center",
    title: "text-base font-semibold text-ink",
    description: "max-w-md text-xs leading-5 text-ink-muted",
  },
})

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: React.ReactNode
}) {
  const styles = emptyState()

  return (
    <div className={styles.root()}>
      <div className={styles.title()}>{title}</div>
      <p className={styles.description()}>{description}</p>
      {action}
    </div>
  )
}
