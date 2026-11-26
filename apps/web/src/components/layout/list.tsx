import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"
import { states } from "@/lib/shared-styles"

const list = tv({
  slots: {
    root: "w-full",
    item: "flex w-full items-center justify-between gap-6 py-2.5 text-left",
    content: "flex min-w-0 items-center gap-4",
    text: "min-w-0",
    title: "truncate text-sm font-medium text-ink",
    description: "mt-0.5 truncate text-xs text-ink-muted",
    trailing: "flex shrink-0 items-center gap-2",
  },
  variants: {
    divided: {
      true: { root: "divide-y divide-line" },
      false: {},
    },
    interactive: {
      true: { item: cn("rounded-lg px-2 transition-colors", states.hover.surface) },
      false: {},
    },
  },
  defaultVariants: { divided: false, interactive: false },
})

export function List({
  divided = false,
  className,
  children,
}: {
  divided?: boolean
  className?: string
  children: React.ReactNode
}) {
  const styles = list({ divided })

  return (
    <ul role="list" className={styles.root({ class: className })}>
      {children}
    </ul>
  )
}

export function ListItem({
  leading,
  title,
  description,
  trailing,
  onClick,
  className,
}: {
  leading?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  trailing?: React.ReactNode
  onClick?: () => void
  className?: string
}) {
  const styles = list({ interactive: Boolean(onClick) })
  const content = (
    <React.Fragment>
      {leading && <div className="flex shrink-0 items-center">{leading}</div>}
      <div className={styles.text()}>
        <div className={styles.title()}>{title}</div>
        {description && <div className={styles.description()}>{description}</div>}
      </div>
    </React.Fragment>
  )
  const row = (
    <React.Fragment>
      <div className={styles.content()}>{content}</div>
      {trailing && <div className={styles.trailing()}>{trailing}</div>}
    </React.Fragment>
  )

  return (
    <li>
      {onClick ? (
        <button type="button" onClick={onClick} className={styles.item({ class: className })}>
          {row}
        </button>
      ) : (
        <div className={styles.item({ class: className })}>{row}</div>
      )}
    </li>
  )
}
