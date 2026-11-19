import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

const text = tv({
  variants: {
    size: {
      xs: "text-xs leading-4",
      sm: "text-sm",
      md: "text-sm leading-5",
      lg: "text-base leading-6",
      xl: "text-xl leading-7",
      "2xl": "text-2xl leading-8",
    },
    tone: {
      default: "text-ink",
      muted: "text-ink-muted",
      danger: "text-rose-600",
      success: "text-emerald-500",
      warning: "text-amber-500",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "default",
    weight: "normal",
  },
})

export type TextSize = NonNullable<VariantProps<typeof text>["size"]>
export type TextTone = NonNullable<VariantProps<typeof text>["tone"]>
export type TextWeight = NonNullable<VariantProps<typeof text>["weight"]>

export function Text({
  as,
  size,
  tone,
  weight,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof text> & {
    as?: React.ElementType
  }) {
  const Component = (as ?? "p") as React.ElementType
  return <Component className={text({ size, tone, weight, class: className })} {...props} />
}
