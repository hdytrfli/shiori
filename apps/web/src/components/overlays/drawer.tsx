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
      className={cn("fixed inset-0 z-50 overflow-y-auto", "shiori-scrim shiori-overlay", className)}
      {...props}
    />
  )
}

const sheetWidth = {
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  "2xl": "sm:max-w-2xl",
} as const

function DrawerContent({
  className,
  variant = "sheet",
  size = "lg",
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DrawerPrimitives.Content> & {
  variant?: "sheet" | "nav"
  size?: keyof typeof sheetWidth
}) {
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DrawerPrimitives.Content
        ref={forwardedRef}
        className={cn(
          "fixed z-50 flex flex-col overflow-y-auto focus:outline-none",
          variant === "nav"
            ? cn(
                "shiori-nav-drawer inset-y-0 left-0 h-full w-72 border-r border-line p-4 max-sm:w-11/12",
                "bg-canvas",
              )
            : cn(
                "shiori-panel",
                "shiori-drawer inset-y-2 mx-auto w-11/12 flex-1 p-4",
                "max-sm:inset-x-2 sm:inset-y-2 sm:right-2 sm:p-6",
                sheetWidth[size],
              ),
          className,
        )}
        {...props}
      />
    </DrawerPortal>
  )
}

function DrawerHeader({ children, className, ref, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      ref={ref}
      className={cn(
        "-mx-4 -mt-4 flex items-center justify-between gap-x-4 border-b border-line px-4 py-3",
        "sm:-mx-6 sm:-mt-6 sm:px-6",
        className,
      )}
      {...props}>
      <div className="flex min-w-0 flex-col gap-y-1">{children}</div>
      <DrawerPrimitives.Close asChild>
        <Button type="button" variant="ghost" shape="icon" aria-label="Close">
          <X aria-hidden="true" />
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
  return (
    <div
      ref={ref}
      className={cn("-mx-4 flex-1 overflow-y-auto px-4 py-4 sm:-mx-6 sm:px-6", className)}
      {...props}
    />
  )
}
DrawerBody.displayName = "Drawer.Body"

function DrawerForm({ className, ref, ...props }: React.ComponentProps<"form">) {
  return <form ref={ref} className={cn("flex min-h-0 flex-1 flex-col", className)} {...props} />
}
DrawerForm.displayName = "Drawer.Form"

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
        "shiori-overlay-footer shiori-overlay-actions",
        "-mx-4 -mb-4 sm:-mx-6 sm:-mb-6",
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
  DrawerForm,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
}
