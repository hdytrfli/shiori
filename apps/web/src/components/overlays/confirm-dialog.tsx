import { Info, TriangleAlert } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Button } from "@/components/controls/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/overlays/dialog"

const confirmDialog = tv({
  slots: {
    content: "flex flex-col items-center text-center",
    icon: "flex size-11 items-center justify-center rounded-full",
    body: "mt-4 flex flex-col gap-1",
    title: "text-sm font-semibold text-ink",
    description: "text-sm leading-6 text-ink-muted",
  },
  variants: {
    tone: {
      default: { icon: "bg-sky-500/15 text-sky-500" },
      danger: { icon: "bg-rose-600/15 text-rose-600" },
    },
  },
  defaultVariants: {
    tone: "default",
  },
})

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  icon,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "default",
  pending = false,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description: React.ReactNode
  icon?: React.ReactNode
  confirmLabel?: string
  cancelLabel?: string
  tone?: "default" | "danger"
  pending?: boolean
  onConfirm: () => void
}) {
  const defaultIcon =
    tone === "danger" ? (
      <TriangleAlert className="size-5" aria-hidden="true" />
    ) : (
      <Info className="size-5" aria-hidden="true" />
    )
  const styles = confirmDialog({ tone })

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader className="sr-only">
          <DialogTitle>{title ?? "Confirm action"}</DialogTitle>
        </DialogHeader>
        <div className={styles.content()}>
          <span className={styles.icon()}>{icon ?? defaultIcon}</span>
          <div className={styles.body()}>
            {title && <div className={styles.title()}>{title}</div>}
            <DialogDescription className={styles.description()}>{description}</DialogDescription>
          </div>
        </div>
        <DialogFooter className="mt-5 sm:justify-center">
          <DialogClose asChild>
            <Button
              type="button"
              variant="secondary"
              disabled={pending}
              className="w-full sm:w-auto">
              {cancelLabel}
            </Button>
          </DialogClose>
          <Button
            type="button"
            variant={tone === "danger" ? "danger" : "primary"}
            isLoading={pending}
            onClick={() => {
              onConfirm()
              onOpenChange(false)
            }}
            className="w-full sm:w-auto">
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
