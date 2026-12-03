import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { useFieldState } from "@/hooks/use-field-state"
import { cn } from "@/lib/format"

const textareaStyles = tv({
  base: cn(
    "shiori-field shiori-readonly",
    "disabled:border-transparent disabled:bg-surface-muted disabled:text-ink-muted",
    "relative col-span-full block w-full min-w-0 resize-none transition",
  ),
  variants: {
    hasError: {
      true: "border-rose-600",
    },
  },
})

type TextareaProps = React.ComponentProps<"textarea"> & VariantProps<typeof textareaStyles>

export function Textarea({
  className,
  hasError,
  rows = 4,
  ref,
  readOnly,
  ...props
}: TextareaProps) {
  const fieldState = useFieldState()
  const invalid = hasError ?? fieldState?.invalid ?? false
  const describedBy = props["aria-describedby"] ?? fieldState?.errorId
  const ariaInvalid = props["aria-invalid"] ?? (invalid ? true : undefined)
  const style = textareaStyles({
    hasError: invalid,
  })

  return (
    <textarea
      ref={ref}
      rows={rows}
      readOnly={readOnly}
      inert={readOnly ? true : undefined}
      className={cn(style, className)}
      {...props}
      aria-invalid={ariaInvalid}
      aria-describedby={describedBy}
    />
  )
}
