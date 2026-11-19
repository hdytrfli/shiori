// @ts-nocheck

import * as DialogPrimitives from "@radix-ui/react-dialog"
import * as React from "react"

import { cn } from "@/lib/format"

const Dialog = (props: React.ComponentProps<typeof DialogPrimitives.Root>) => {
  return <DialogPrimitives.Root {...props} />
}

const DialogTrigger = DialogPrimitives.Trigger

const DialogClose = DialogPrimitives.Close

const DialogPortal = DialogPrimitives.Portal

function DialogOverlay({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DialogPrimitives.Overlay>) {
  return (
    <DialogPrimitives.Overlay
      ref={forwardedRef}
      className={cn("fixed inset-0 z-50 overflow-y-auto", "torii-scrim torii-overlay", className)}
      {...props}
    />
  )
}

function DialogContent({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DialogPrimitives.Content>) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitives.Content
        ref={forwardedRef}
        className={cn(
          "fixed top-1/2 left-1/2 z-50 max-h-svh w-11/12 max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border p-6",
          "border-line",
          "bg-surface dark:bg-surface",
          "torii-dialog",
          className,
        )}
        {...props}
      />
    </DialogPortal>
  )
}

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn("flex flex-col gap-y-1", className)} {...props} />
}

function DialogTitle({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DialogPrimitives.Title>) {
  return (
    <DialogPrimitives.Title
      ref={forwardedRef}
      className={cn("text-lg font-semibold", "text-ink dark:text-ink", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DialogPrimitives.Description>) {
  return (
    <DialogPrimitives.Description
      ref={forwardedRef}
      className={cn("text-ink-muted dark:text-ink-muted", className)}
      {...props}
    />
  )
}

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-2 rounded-b-lg border-t border-line bg-surface-muted px-6 py-3 sm:flex-row sm:justify-end",
        "-mx-6 mt-6 -mb-6",
        className,
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
}
