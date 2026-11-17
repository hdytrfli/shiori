import { AlertCircle, CheckCircle2, Info, X } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Button } from "@/components/ui"
import { ToastContext, type ToastInput } from "@/hooks/use-toast"

const toast = tv({
  slots: {
    root: "torii-toast fixed inset-x-0 bottom-8 mx-auto flex w-fit max-w-safe items-start gap-2 rounded-lg bg-ink px-3 py-2 text-xs text-canvas dark:bg-surface-muted dark:text-ink",
    icon: "mt-0.5 size-3.5 shrink-0 text-canvas/70 dark:text-ink/70",
    body: "min-w-0",
    title: "block text-xs font-medium leading-4",
    description: "block text-xs text-canvas/70 dark:text-ink/70",
    dismiss:
      "ml-1 size-6 p-0 text-canvas/70 hover:bg-canvas/10 hover:text-canvas dark:text-ink/70 dark:hover:bg-ink/10 dark:hover:text-ink",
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
          {toastItem.tone === "success" && (
            <CheckCircle2 className={styles.icon()} aria-hidden="true" />
          )}
          {toastItem.tone === "error" && (
            <AlertCircle className={styles.icon()} aria-hidden="true" />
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
