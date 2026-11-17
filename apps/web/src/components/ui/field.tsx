import * as React from "react"
import { tv } from "tailwind-variants"

const field = tv({
  slots: {
    root: "flex flex-col gap-1.5",
    label: "flex items-center gap-1.5 text-xs font-medium text-ink",
    dot: "size-1.5 rounded-full bg-danger",
    hint: "text-xs text-ink-muted",
  },
})

export function Field({
  label,
  hint,
  required = false,
  children,
}: {
  label: React.ReactNode
  hint?: React.ReactNode
  required?: boolean
  children: React.ReactNode
}) {
  const styles = field()

  return (
    <label className={styles.root()}>
      <span className={styles.label()}>
        {label}
        {required && <span className={styles.dot()} aria-hidden="true" />}
      </span>
      {children}
      {hint && <span className={styles.hint()}>{hint}</span>}
    </label>
  )
}
