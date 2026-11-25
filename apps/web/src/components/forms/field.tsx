import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"

const field = tv({
  slots: {
    root: "flex flex-col gap-1.5 has-[textarea]:col-span-full",
    label: "flex items-center gap-1 text-xs font-medium text-ink",
    required: "text-rose-600",
    hint: "text-xs text-ink-muted",
    error: "text-xs text-rose-600",
  },
})

interface FieldState {
  invalid: boolean
  errorId?: string
}

const FieldContext = React.createContext<FieldState | null>(null)

export function useFieldState(): FieldState | null {
  return React.useContext(FieldContext)
}

export function Field({
  label,
  hint,
  error,
  required = false,
  group = false,
  full = false,
  className,
  children,
}: {
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  required?: boolean
  group?: boolean
  full?: boolean
  className?: string
  children: React.ReactNode
}) {
  const styles = field()
  const root = styles.root({ class: cn({ "col-span-full": full }, className) })
  const labelId = React.useId()
  const messageId = React.useId()
  const invalid = Boolean(error)
  const errorId = invalid ? messageId : undefined
  const state: FieldState = { invalid, errorId }

  const content = (
    <React.Fragment>
      <span id={group ? labelId : undefined} className={styles.label()}>
        {label}
        {required && (
          <span className={styles.required()} aria-hidden="true">
            *
          </span>
        )}
      </span>
      <FieldContext.Provider value={state}>{children}</FieldContext.Provider>
      {error && (
        <span id={errorId} className={styles.error()}>
          {error}
        </span>
      )}
      {!error && hint && <span className={styles.hint()}>{hint}</span>}
    </React.Fragment>
  )

  if (group) {
    return (
      <div className={root} role="group" aria-labelledby={labelId}>
        {content}
      </div>
    )
  }

  return <label className={root}>{content}</label>
}
