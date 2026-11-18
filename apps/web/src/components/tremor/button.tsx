import { Slot } from "@radix-ui/react-slot"
import { Loader } from "lucide-react"
import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cn } from "@/lib/format"

const buttonVariants = tv({
  base: "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border px-3 py-2 text-center text-sm font-medium transition-colors duration-100 ease-in-out disabled:pointer-events-none border-transparent",
  variants: {
    variant: {
      primary: "bg-ink text-canvas hover:brightness-90 disabled:bg-line",
      secondary: "border-line text-ink bg-surface hover:bg-surface-muted disabled:text-ink-muted",
      light: "text-ink bg-line hover:bg-line disabled:bg-surface-muted disabled:text-ink-muted",
      ghost: "text-ink bg-transparent hover:bg-surface-muted disabled:text-ink-muted",
      danger: "bg-rose-600 text-canvas hover:brightness-90 disabled:bg-line",
    },
    size: {
      md: "",
      sm: "px-2 py-1 text-xs",
      xs: "gap-1 px-1.5 py-0.5 text-xs",
      icon: "size-9 p-0",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
})

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    isLoading?: boolean
    loadingText?: string
  }

export function Button({
  asChild,
  isLoading = false,
  loadingText,
  className,
  disabled,
  variant,
  size,
  children,
  ref,
  ...props
}: ButtonProps) {
  const style = buttonVariants({ variant, size })
  const Component = asChild ? Slot : "button"

  return (
    <Component
      ref={ref}
      className={cn(style, className)}
      disabled={disabled || isLoading}
      tremor-id="tremor-raw"
      {...props}>
      {isLoading ? (
        <React.Fragment>
          <Loader className="size-4 shrink-0 animate-spin" aria-hidden="true" />
          {loadingText ?? "Loading..."}
        </React.Fragment>
      ) : (
        children
      )}
    </Component>
  )
}
export { buttonVariants }
