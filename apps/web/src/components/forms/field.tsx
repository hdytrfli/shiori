import * as React from "react"
import { tv } from "tailwind-variants"

const field = tv({
  slots: {
    root: "flex flex-col gap-1.5 has-[textarea]:col-span-full",
    label: "relative flex items-center text-xs font-medium text-ink",
    dot: "absolute top-1/2 -left-3 size-1.5 -translate-y-1/2 rounded-full bg-rose-600",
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
  children,
}: {
  label: React.ReactNode
  hint?: React.ReactNode
  error?: React.ReactNode
  required?: boolean
  children: React.ReactNode
}) {
  const styles = field()
  const messageId = React.useId()
  const invalid = Boolean(error)
  const errorId = invalid ? messageId : undefined
  const state: FieldState = { invalid, errorId }

  return (
    <label className={styles.root()}>
      <span className={styles.label()}>
        {label}
        {required && <span className={styles.dot()} aria-hidden="true" />}
      </span>
      <FieldContext.Provider value={state}>{children}</FieldContext.Provider>
      {error && (
        <span id={errorId} className={styles.error()}>
          {error}
        </span>
      )}
      {!error && hint && <span className={styles.hint()}>{hint}</span>}
    </label>
  )
}
