import * as CheckboxPrimitives from "@radix-ui/react-checkbox"
import * as React from "react"
import { tv } from "tailwind-variants"

import { states } from "@/lib/shared-styles"

const checkboxStyles = tv({
  base: [
    "relative inline-flex size-4 shrink-0 appearance-none items-center justify-center rounded border border-line transition duration-100 ease-in-out enabled:cursor-pointer",
    "text-canvas",
    "bg-surface",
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

function Checkbox({
  className,
  checked,
  readOnly = false,
  onCheckedChange,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitives.Root> & { readOnly?: boolean }) {
  return (
    <CheckboxPrimitives.Root
      ref={forwardedRef}
      {...props}
      checked={checked}
      aria-readonly={readOnly ? true : undefined}
      onCheckedChange={readOnly ? undefined : onCheckedChange}
      className={checkboxStyles({
        disabled: props.disabled === true,
        readOnly: readOnly && !props.disabled,
        class: className,
      })}
      tremor-id="tremor-raw">
      <CheckboxPrimitives.Indicator asChild className="flex size-full items-center justify-center">
        {checked === "indeterminate" ? (
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <line
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              x1="4"
              x2="12"
              y1="8"
              y2="8"></line>
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M11.2 5.59998L6.79999 9.99998L4.79999 7.99998"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"></path>
          </svg>
        )}
      </CheckboxPrimitives.Indicator>
    </CheckboxPrimitives.Root>
  )
}

export { Checkbox }
