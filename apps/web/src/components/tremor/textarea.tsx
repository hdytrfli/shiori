import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cn } from "@/lib/format"

const textareaStyles = tv({
  base: [
    "relative block w-full min-w-0 resize-none rounded-md border px-2.5 py-2 transition sm:text-sm",
    "border-line text-ink placeholder:text-ink-muted/70 bg-surface",
    "disabled:border-line disabled:bg-surface-muted disabled:text-ink-muted/70",
  ],
  variants: {
    hasError: {
      true: "border-danger ring-2 ring-danger/30",
    },
  },
})

type TextareaProps = React.ComponentProps<"textarea"> & VariantProps<typeof textareaStyles>

export function Textarea({ className, hasError, rows = 4, ref, ...props }: TextareaProps) {
  const style = textareaStyles({ hasError })

  return <textarea ref={ref} rows={rows} className={cn(style, className)} {...props} />
}
