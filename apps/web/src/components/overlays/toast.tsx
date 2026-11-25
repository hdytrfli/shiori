import { Check, Info, OctagonAlert, TriangleAlert, X } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Button } from "@/components/controls/button"

export type ToastTone = "success" | "warning" | "error" | "info"

export interface ToastInput {
  title: string
  description: string
  tone?: ToastTone
}

export const ToastContext = React.createContext<(input: ToastInput) => void>(() => {})

export function useToast() {
  return React.useContext(ToastContext)
}

const toast = tv({
  slots: {
    root: "torii-toast fixed inset-x-0 bottom-8 mx-auto flex w-fit max-w-safe min-w-72 items-start gap-2 rounded-lg bg-ink px-3 py-2 text-sm text-canvas dark:bg-surface-muted dark:text-ink",
    icon: "mt-0.5 size-4 shrink-0 text-on-dark",
    body: "min-w-0",
    title: "block text-sm font-medium leading-5",
    description: "block text-sm text-on-dark",
    dismiss: "ml-1 size-6 p-0 text-on-dark hover:bg-on-dark-soft hover:text-on-dark",
  },
})

interface ToastItem extends ToastInput {
  id: number
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toastItem, setToastItem] = React.useState<ToastItem | null>(null)
  const styles = toast()

  React.useEffect(() => {
    if (!toastItem) return
    const timer = window.setTimeout(() => {
      return setToastItem(null)
    }, 3500)
    return () => {
      return window.clearTimeout(timer)
    }
  }, [toastItem])

  return (
    <ToastContext.Provider
      value={(input) => {
        return setToastItem({ ...input, id: Date.now() })
      }}>
      {children}
      {toastItem && (
        <div role="status" aria-live="polite" className={styles.root()}>
          {toastItem.tone === "success" && <Check className={styles.icon()} aria-hidden="true" />}
          {toastItem.tone === "warning" && (
            <TriangleAlert className={styles.icon()} aria-hidden="true" />
          )}
          {toastItem.tone === "error" && (
            <OctagonAlert className={styles.icon()} aria-hidden="true" />
          )}
          {(toastItem.tone === "info" || !toastItem.tone) && (
            <Info className={styles.icon()} aria-hidden="true" />
          )}
          <span className={styles.body()}>
            <span className={styles.title()}>{toastItem.title}</span>
            {toastItem.description && (
              <span className={styles.description()}>{toastItem.description}</span>
            )}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              return setToastItem(null)
            }}
            className={styles.dismiss()}
            aria-label="Dismiss notification">
            <X className="size-3" aria-hidden="true" />
          </Button>
        </div>
      )}
    </ToastContext.Provider>
  )
}
