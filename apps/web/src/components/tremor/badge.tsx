import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cn } from "@/lib/format"

const badgeVariants = tv({
  base: "inline-flex items-center gap-x-1.5 whitespace-nowrap text-xs font-medium",
  variants: {
    variant: {
      default: "text-ink",
      primary: "text-canvas",
      neutral: "text-ink-muted",
      success: "text-emerald-500",
      info: "text-sky-500",
      error: "text-rose-600",
      warning: "text-amber-500",
    },
    type: {
      solid: "rounded-full px-2 py-0.5",
      dot: "bg-transparent px-0 font-medium text-ink",
    },
  },
  compoundVariants: [
    { type: "solid", variant: "default", class: "bg-surface-muted text-ink" },
    { type: "solid", variant: "primary", class: "bg-ink text-canvas" },
    { type: "solid", variant: "neutral", class: "bg-surface-muted text-ink-muted" },
    { type: "solid", variant: "success", class: "bg-emerald-500/15 text-emerald-500" },
    { type: "solid", variant: "info", class: "bg-sky-500/15 text-sky-500" },
    { type: "solid", variant: "error", class: "bg-rose-600/15 text-rose-600" },
    { type: "solid", variant: "warning", class: "bg-amber-500/15 text-amber-500" },
  ],
  defaultVariants: {
    variant: "default",
    type: "solid",
  },
})

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    dotClassName?: string
  }

const dotColor: Record<string, string> = {
  default: "bg-ink-muted",
  primary: "bg-ink",
  neutral: "bg-ink-muted",
  success: "bg-emerald-500",
  info: "bg-sky-500",
  error: "bg-rose-600",
  warning: "bg-amber-500",
}

export function Badge({
  className,
  variant,
  type,
  children,
  ref,
  dotClassName,
  ...props
}: BadgeProps) {
  const style = badgeVariants({ variant, type })

  return (
    <span ref={ref} className={cn(style, className)} tremor-id="tremor-raw" {...props}>
      {type === "dot" && (
        <span
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            dotColor[variant ?? "default"],
            dotClassName,
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
export { badgeVariants }
