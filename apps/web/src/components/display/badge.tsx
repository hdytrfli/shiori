import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cn } from "@/lib/format"
import { tone } from "@/lib/shared-styles"

const badgeVariants = tv({
  base: "inline-flex items-center gap-x-1.5 whitespace-nowrap text-xs font-medium",
  variants: {
    variant: {
      primary: tone.text.primary,
      neutral: tone.text.neutral,
      success: tone.text.success,
      info: tone.text.info,
      error: tone.text.error,
      warning: tone.text.warning,
    },
    type: {
      solid: "rounded-full px-2 py-0.5",
      dot: "bg-transparent px-0 font-medium text-ink",
    },
  },
  compoundVariants: [
    { type: "solid", variant: "primary", class: cn(tone.surface.primary, tone.text.primary) },
    { type: "solid", variant: "neutral", class: cn(tone.surface.neutral, tone.text.neutral) },
    { type: "solid", variant: "success", class: cn(tone.surface.success, tone.text.success) },
    { type: "solid", variant: "info", class: cn(tone.surface.info, tone.text.info) },
    { type: "solid", variant: "error", class: cn(tone.surface.error, tone.text.error) },
    { type: "solid", variant: "warning", class: cn(tone.surface.warning, tone.text.warning) },
  ],
  defaultVariants: {
    variant: "neutral",
    type: "solid",
  },
})

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    dotClassName?: string
  }

const dotColor: Record<string, string> = {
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
            dotColor[variant ?? "neutral"],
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
