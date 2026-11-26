import * as React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { useFieldState } from "@/components/forms/field"
import { cn } from "@/lib/format"
import { field, states } from "@/lib/shared-styles"

const textareaStyles = tv({
  base: [
    "relative block w-full min-w-0 resize-none transition col-span-full",
    field.base,
    states.readOnly.native,
  ],
  variants: {
    hasError: {
      true: states.invalid,
    },
    disabled: { true: states.disabled.native },
  },
})

type TextareaProps = React.ComponentProps<"textarea"> & VariantProps<typeof textareaStyles>

export function Textarea({ className, hasError, rows = 4, ref, ...props }: TextareaProps) {
  const fieldState = useFieldState()
  const invalid = hasError ?? fieldState?.invalid ?? false
  const describedBy = props["aria-describedby"] ?? fieldState?.errorId
  const ariaInvalid = props["aria-invalid"] ?? (invalid ? true : undefined)
  const style = textareaStyles({
    hasError: invalid,
    disabled: props.disabled === true,
  })

  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(style, className)}
      {...props}
      aria-invalid={ariaInvalid}
      aria-describedby={describedBy}
    />
  )
}
