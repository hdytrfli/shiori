import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cn } from "@/lib/format"

const badgeVariants = tv({
  base: "inline-flex items-center gap-x-1.5 whitespace-nowrap text-xs font-medium",
  variants: {
    variant: {
      default: "text-ink",
      primary: "text-brand-ink",
      neutral: "text-ink-muted",
      success: "text-success",
      info: "text-info",
      error: "text-danger",
      warning: "text-warning",
    },
    type: {
      solid: "rounded-full px-2 py-0.5",
      dot: "bg-transparent px-0 text-ink",
    },
  },
  compoundVariants: [
    { type: "solid", variant: "default", class: "bg-surface-muted text-ink" },
    { type: "solid", variant: "primary", class: "bg-brand text-brand-ink" },
    { type: "solid", variant: "neutral", class: "bg-surface-muted text-ink-muted" },
    { type: "solid", variant: "success", class: "bg-success-soft text-success" },
    { type: "solid", variant: "info", class: "bg-info-soft text-info" },
    { type: "solid", variant: "error", class: "bg-danger-soft text-danger" },
    { type: "solid", variant: "warning", class: "bg-warning-soft text-warning" },
  ],
  defaultVariants: {
    variant: "default",
    type: "solid",
  },
})

type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>

const dotColor: Record<string, string> = {
  default: "bg-ink-muted",
  primary: "bg-brand",
  neutral: "bg-ink-muted",
  success: "bg-success",
  info: "bg-info",
  error: "bg-danger",
  warning: "bg-warning",
}

export function Badge({ className, variant, type, children, ref, ...props }: BadgeProps) {
  const style = badgeVariants({ variant, type })

  return (
    <span ref={ref} className={cn(style, className)} tremor-id="tremor-raw" {...props}>
      {type === "dot" && (
        <span
          className={cn("size-1.5 shrink-0 rounded-full", dotColor[variant ?? "default"])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
export { badgeVariants }
