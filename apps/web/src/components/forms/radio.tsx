import * as RadioGroupPrimitives from "@radix-ui/react-radio-group"
import { Check } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { useFieldState } from "@/components/forms/field"
import { states } from "@/lib/shared-styles"

const radioItemStyles = tv({
  base: [
    "relative inline-flex size-4 shrink-0 appearance-none items-center justify-center rounded-full border border-line bg-surface text-canvas transition duration-100 ease-in-out outline-none",
    "enabled:cursor-pointer",
    states.selected,
  ],
  variants: {
    disabled: {
      true: states.disabled.data,
    },
    readOnly: {
      true: states.readOnly.base,
    },
  },
  defaultVariants: {
    disabled: false,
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
      aria-readonly={readOnly ? true : undefined}
      className={radioItemStyles({
        disabled: props.disabled === true,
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
