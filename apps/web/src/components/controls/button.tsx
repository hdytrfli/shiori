import { Slot } from "@radix-ui/react-slot"
import { Loader } from "lucide-react"
import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/overlays/tooltip"
import { cn } from "@/lib/format"

const buttonVariants = tv({
  base: "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border px-3 py-2 text-center text-sm font-medium transition-colors duration-100 ease-in-out disabled:pointer-events-none border-transparent",
  variants: {
    variant: {
      primary: "bg-ink text-canvas hover:brightness-90 disabled:bg-line disabled:text-ink-muted",
      secondary:
        "border-line text-ink bg-surface hover:bg-surface-muted disabled:border-line disabled:bg-surface-muted disabled:text-ink-muted",
      light: "text-ink bg-line hover:bg-line disabled:bg-surface-muted disabled:text-ink-muted",
      ghost: "text-ink bg-transparent hover:bg-surface-muted disabled:text-ink-muted",
      danger: "bg-rose-600 text-on-dark hover:brightness-90 disabled:bg-line",
    },
    size: {
      md: "",
      sm: "px-2 py-1 text-xs",
      xs: "gap-1 px-1.5 py-0.5 text-xs",
    },
    shape: {
      default: "",
      icon: "",
    },
  },
  compoundVariants: [
    { shape: "icon", size: "md", class: "size-9.5 p-2" },
    { shape: "icon", size: "sm", class: "size-8 p-1.5" },
    { shape: "icon", size: "xs", class: "size-8 p-1.5" },
  ],
  defaultVariants: {
    variant: "primary",
    size: "md",
    shape: "default",
  },
})

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    isLoading?: boolean
    loadingText?: string
    tooltip?: string
  }

export function Button({
  asChild,
  isLoading = false,
  loadingText,
  tooltip,
  className,
  disabled,
  variant,
  size,
  shape,
  children,
  ref,
  ...props
}: ButtonProps) {
  const resolvedVariant = isLoading ? "light" : variant
  const style = buttonVariants({ variant: resolvedVariant, size, shape })
  const Component = asChild ? Slot : "button"
  const hasTooltip = tooltip !== undefined && shape === "icon"
  const isDisabled = disabled || isLoading
  const label = props["aria-label"] ?? (hasTooltip ? tooltip : undefined)

  const button = (
    <Component
      ref={ref}
      className={cn(style, className)}
      disabled={isDisabled}
      tremor-id="tremor-raw"
      {...props}
      aria-label={label}>
      {isLoading ? (
        <React.Fragment>
          <Loader className="size-4 shrink-0 animate-spin" aria-hidden="true" />
          {shape !== "icon" && (loadingText ?? "Loading...")}
        </React.Fragment>
      ) : (
        children
      )}
    </Component>
  )

  if (!hasTooltip) return button

  const trigger = isDisabled ? (
    <span className="inline-flex outline-none" tabIndex={0}>
      {button}
    </span>
  ) : (
    button
  )

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger asChild>{trigger}</TooltipTrigger>
        <TooltipContent>{tooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
export { buttonVariants }
