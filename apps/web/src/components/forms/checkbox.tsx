import * as CheckboxPrimitives from "@radix-ui/react-checkbox"
import * as React from "react"

import { cn } from "@/lib/format"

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
      className={cn(
        "relative inline-flex size-4 shrink-0 appearance-none items-center justify-center rounded border border-line transition duration-100 ease-in-out enabled:cursor-pointer",
        "text-canvas",
        "bg-surface",
        "data-disabled:border-line data-disabled:bg-surface-muted data-disabled:text-ink-muted",
        "enabled:data-[state=checked]:border-ink enabled:data-[state=checked]:bg-ink",
        "enabled:data-[state=indeterminate]:border-ink enabled:data-[state=indeterminate]:bg-ink",
        { "border-dashed": readOnly && !props.disabled },
        className,
      )}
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
