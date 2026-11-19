import * as DrawerPrimitives from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { cn } from "@/lib/format"

const Drawer = (props: React.ComponentProps<typeof DrawerPrimitives.Root>) => {
  return <DrawerPrimitives.Root tremor-id="tremor-raw" {...props} />
}

function DrawerTrigger({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof DrawerPrimitives.Trigger>) {
  return <DrawerPrimitives.Trigger ref={ref} className={cn(className)} {...props} />
}
DrawerTrigger.displayName = "Drawer.Trigger"

function DrawerClose({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof DrawerPrimitives.Close>) {
  return <DrawerPrimitives.Close ref={ref} className={cn(className)} {...props} />
}
DrawerClose.displayName = "Drawer.Close"

const DrawerPortal = DrawerPrimitives.Portal

function DrawerOverlay({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DrawerPrimitives.Overlay>) {
  return (
    <DrawerPrimitives.Overlay
      ref={forwardedRef}
      className={cn("fixed inset-0 z-50 overflow-y-auto", "torii-scrim torii-overlay", className)}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  variant = "sheet",
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DrawerPrimitives.Content> & {
  variant?: "sheet" | "nav"
}) {
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DrawerPrimitives.Content
        ref={forwardedRef}
        className={cn(
          "fixed z-50 flex flex-col overflow-y-auto focus:outline-none",
          {
            "torii-nav-drawer inset-y-0 left-0 h-full w-72 border-r border-line bg-canvas p-4 max-sm:w-11/12":
              variant === "nav",
            "torii-drawer inset-y-2 mx-auto w-11/12 flex-1 rounded-lg border border-line bg-surface p-4 max-sm:inset-x-2 sm:inset-y-2 sm:right-2 sm:max-w-lg sm:p-6":
              variant !== "nav",
          },
          className,
        )}
        {...props}
      />
    </DrawerPortal>
  )
}

function DrawerHeader({ children, className, ref, ...props }: React.ComponentProps<"div">) {
  return (
    <div ref={ref} className="flex items-start justify-between gap-x-4 pb-4" {...props}>
      <div className={cn("mt-1 flex flex-col gap-y-1", className)}>{children}</div>
      <DrawerPrimitives.Close asChild>
        <Button variant="ghost" className="aspect-square p-1">
          <X className="size-5" aria-hidden="true" />
        </Button>
      </DrawerPrimitives.Close>
    </div>
  )
}

DrawerHeader.displayName = "Drawer.Header"

function DrawerTitle({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DrawerPrimitives.Title>) {
  return (
    <DrawerPrimitives.Title
      ref={forwardedRef}
      className={cn("text-base font-semibold", "text-ink dark:text-ink", className)}
      {...props}
    />
  )
}

function DrawerBody({ className, ref, ...props }: React.ComponentProps<"div">) {
  return <div ref={ref} className={cn("flex-1 py-4", className)} {...props} />
}
DrawerBody.displayName = "Drawer.Body"

function DrawerDescription({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DrawerPrimitives.Description>) {
  return (
    <DrawerPrimitives.Description
      ref={forwardedRef}
      className={cn("text-ink-muted dark:text-ink-muted", className)}
      {...props}
    />
  )
}

const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-2 rounded-b-lg border-t border-line bg-surface-muted py-3 sm:flex-row sm:justify-end",
        "-mx-4 -mb-4 px-4 sm:-mx-6 sm:-mb-6 sm:px-6",
        className,
      )}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
}
