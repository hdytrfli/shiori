import * as React from "react"
import { tv } from "tailwind-variants"

const field = tv({
  slots: {
    root: "flex flex-col gap-1.5",
    label: "relative flex items-center text-xs font-medium text-ink",
    dot: "absolute top-1/2 -left-3 size-1.5 -translate-y-1/2 rounded-full bg-rose-600",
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
