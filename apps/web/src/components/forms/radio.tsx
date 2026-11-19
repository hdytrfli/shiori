import * as RadioGroupPrimitives from "@radix-ui/react-radio-group"
import { Check } from "lucide-react"
import * as React from "react"

import { useFieldState } from "@/components/forms/field"
import { cn } from "@/lib/format"

export function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitives.Root>) {
  const field = useFieldState()
  return (
    <RadioGroupPrimitives.Root
      className={className}
      aria-invalid={field?.invalid ? true : undefined}
      aria-describedby={field?.errorId}
      {...props}
    />
  )
}

export function RadioItem({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitives.Item>) {
  return (
    <RadioGroupPrimitives.Item
      ref={ref}
      className={cn(
        "relative inline-flex size-4 shrink-0 appearance-none items-center justify-center rounded-full border border-line bg-surface text-canvas transition duration-100 ease-in-out outline-none enabled:cursor-pointer",
        "data-disabled:border-line data-disabled:bg-surface-muted",
        "enabled:data-[state=checked]:border-ink enabled:data-[state=checked]:bg-ink",
        className,
      )}
      {...props}>
      <RadioGroupPrimitives.Indicator asChild>
        <Check className="size-2.5" strokeWidth={4} aria-hidden="true" />
      </RadioGroupPrimitives.Indicator>
    </RadioGroupPrimitives.Item>
  )
}
