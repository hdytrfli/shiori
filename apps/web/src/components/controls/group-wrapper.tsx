import * as React from "react"
import { tv } from "tailwind-variants"

const groupWrapper = tv({
  base: "shiori-group",
  variants: {
    invalid: {
      true: "[&_input]:border-rose-600 [&_textarea]:border-rose-600 [&>button]:border-rose-600",
      false: "",
    },
  },
  defaultVariants: { invalid: false },
})

export function GroupWrapper({
  className,
  role = "group",
  invalid = false,
  ...props
}: React.ComponentProps<"div"> & { invalid?: boolean }) {
  const styles = groupWrapper({ invalid, class: className })
  return (
    <div
      role={role}
      aria-invalid={invalid ? true : undefined}
      data-invalid={invalid ? true : undefined}
      className={styles}
      {...props}
    />
  )
}
