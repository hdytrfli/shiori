import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"

const toggle = tv({
  slots: {
    root: "relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 ease-in-out",
    thumb: cn(
      "absolute top-0.5 h-3.5 w-3.5 rounded-full",
      "transition-all duration-150 ease-in-out",
    ),
  },
  variants: {
    checked: {
      true: {
        root: "border-accent-surface bg-accent-surface",
        thumb: "left-4.5 bg-accent-ink",
      },
      false: {
        root: "border-line bg-surface-muted",
        thumb: "left-0.5 bg-canvas",
      },
    },
    disabled: {
      true: "shiori-disabled-soft",
    },
    readOnly: {
      true: "border-dashed",
    },
  },
  defaultVariants: {
    checked: false,
    disabled: false,
    readOnly: false,
  },
})

export function Switch({
  checked,
  onChange,
  disabled = false,
  readOnly = false,
  className,
  ...props
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  readOnly?: boolean
  className?: string
} & Omit<React.ComponentProps<"button">, "onClick" | "onChange" | "role" | "type">) {
  const styles = toggle({ checked, disabled, readOnly: readOnly && !disabled })

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      inert={readOnly ? true : undefined}
      aria-readonly={readOnly ? true : undefined}
      disabled={disabled}
      onClick={() => {
        if (readOnly) return
        return onChange(!checked)
      }}
      className={styles.root({ class: className })}
      {...props}>
      <span className={styles.thumb()} />
    </button>
  )
}
