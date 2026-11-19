import * as React from "react"
import { tv } from "tailwind-variants"

const toggle = tv({
  slots: {
    root: "relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 ease-in-out disabled:pointer-events-none disabled:opacity-50",
    thumb:
      "absolute top-0.5 h-3.5 w-3.5 rounded-full bg-canvas transition-all duration-150 ease-in-out",
  },
  variants: {
    checked: {
      true: {
        root: "border-ink bg-ink",
        thumb: "left-4.5",
      },
      false: {
        root: "border-line bg-surface-muted",
        thumb: "left-0.5",
      },
    },
  },
  defaultVariants: {
    checked: false,
  },
})

export function Switch({
  checked,
  onChange,
  disabled = false,
  className,
  ...props
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  className?: string
} & Omit<React.ComponentProps<"button">, "onClick" | "onChange" | "role" | "type">) {
  const styles = toggle({ checked })

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => {
        return onChange(!checked)
      }}
      className={styles.root({ class: className })}
      {...props}>
      <span className={styles.thumb()} />
    </button>
  )
}
