import * as PopoverPrimitives from "@radix-ui/react-popover"
import * as React from "react"

import { cn } from "@/lib/format"
import { surface } from "@/lib/shared-styles"

const Popover = (props: React.ComponentProps<typeof PopoverPrimitives.Root>) => {
  return <PopoverPrimitives.Root {...props} />
}

function PopoverTrigger({
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof PopoverPrimitives.Trigger>) {
  return <PopoverPrimitives.Trigger ref={forwardedRef} {...props} />
}

function PopoverAnchor({
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof PopoverPrimitives.Anchor>) {
  return <PopoverPrimitives.Anchor ref={forwardedRef} {...props} />
}

function PopoverClose({
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof PopoverPrimitives.Close>) {
  return <PopoverPrimitives.Close ref={forwardedRef} {...props} />
}

function PopoverContent({
  className,
  sideOffset = 10,
  side = "bottom",
  align = "center",
  collisionPadding,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof PopoverPrimitives.Content>) {
  return (
    <PopoverPrimitives.Portal>
      <PopoverPrimitives.Content
        ref={forwardedRef}
        sideOffset={sideOffset}
        side={side}
        align={align}
        collisionPadding={collisionPadding}
        avoidCollisions
        className={cn(
          surface.panel,
          "torii-popover z-50 max-h-(--radix-popper-available-height) min-w-60 overflow-y-auto p-3 text-sm text-ink outline-none",
          className,
        )}
        {...props}
      />
    </PopoverPrimitives.Portal>
  )
}

export { Popover, PopoverAnchor, PopoverClose, PopoverContent, PopoverTrigger }
