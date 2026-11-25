import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { useFieldState } from "@/components/forms/field"
import { cn } from "@/lib/format"

const textareaStyles = tv({
  base: [
    "relative block w-full min-w-0 resize-none rounded-md border px-2.5 py-2 transition sm:text-sm col-span-full",
    "border-line text-ink placeholder:text-ink-muted focus-visible:border-subtle bg-surface",
    "disabled:border-line disabled:bg-surface-muted disabled:text-ink-muted",
  ],
  variants: {
    hasError: {
      true: "border-rose-600",
    },
  },
})

type TextareaProps = React.ComponentProps<"textarea"> & VariantProps<typeof textareaStyles>

export function Textarea({ className, hasError, rows = 4, ref, ...props }: TextareaProps) {
  const fieldState = useFieldState()
  const invalid = hasError ?? fieldState?.invalid ?? false
  const describedBy = props["aria-describedby"] ?? fieldState?.errorId
  const ariaInvalid = props["aria-invalid"] ?? (invalid ? true : undefined)
  const style = textareaStyles({ hasError: invalid })

  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(style, { "border-dashed": props.readOnly && !props.disabled }, className)}
      {...props}
      aria-invalid={ariaInvalid}
      aria-describedby={describedBy}
    />
  )
}
