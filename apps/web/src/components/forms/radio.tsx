import * as RadioGroupPrimitives from "@radix-ui/react-radio-group"
import { Check } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { useFieldState } from "@/hooks/use-field-state"
import { cn } from "@/lib/format"

const radioItemStyles = tv({
  base: cn(
    "relative inline-flex size-4 shrink-0 appearance-none items-center justify-center",
    "rounded-full",
    "border border-line bg-surface text-accent-ink",
    "transition duration-100 ease-in-out outline-none enabled:cursor-pointer",
    "selected:border-accent-surface selected:bg-accent-surface",
    "data-disabled:border-transparent data-disabled:bg-surface-muted data-disabled:text-ink-muted",
  ),
  variants: {
    readOnly: {
      true: "border-dashed",
    },
  },
  defaultVariants: {
    readOnly: false,
  },
})

export function RadioGroup({
  className,
  readOnly = false,
  onValueChange,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitives.Root> & { readOnly?: boolean }) {
  const fieldState = useFieldState()
  return (
    <RadioGroupPrimitives.Root
      className={className}
      inert={readOnly ? true : undefined}
      aria-invalid={fieldState?.invalid ? true : undefined}
      aria-describedby={fieldState?.errorId}
      aria-readonly={readOnly ? true : undefined}
      onValueChange={readOnly ? undefined : onValueChange}
      {...props}
    />
  )
}

export function RadioItem({
  className,
  readOnly = false,
  ref,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitives.Item> & { readOnly?: boolean }) {
  return (
    <RadioGroupPrimitives.Item
      ref={ref}
      inert={readOnly ? true : undefined}
      aria-readonly={readOnly ? true : undefined}
      className={radioItemStyles({
        readOnly: readOnly && !props.disabled,
        class: className,
      })}
      {...props}>
      <RadioGroupPrimitives.Indicator asChild>
        <Check className="size-2.5" strokeWidth={4} aria-hidden="true" />
      </RadioGroupPrimitives.Indicator>
    </RadioGroupPrimitives.Item>
  )
}
