import * as TooltipPrimitives from "@radix-ui/react-tooltip"
import * as React from "react"

import { cn } from "@/lib/format"

export const TooltipProvider = TooltipPrimitives.Provider
export const Tooltip = TooltipPrimitives.Root
export const TooltipTrigger = TooltipPrimitives.Trigger

export function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof TooltipPrimitives.Content>) {
  return (
    <TooltipPrimitives.Portal>
      <TooltipPrimitives.Content
        sideOffset={sideOffset}
        className={cn(
          "z-50 rounded-md bg-ink px-2 py-1 text-xs font-medium text-canvas",
          className,
        )}
        {...props}
      />
    </TooltipPrimitives.Portal>
  )
}
