import * as React from "react"
import { tv } from "tailwind-variants"

import { states } from "@/lib/shared-styles"

const groupWrapper = tv({
  base: "torii-group",
  variants: {
    invalid: {
      true:
        "[&_input]:" +
        states.invalid +
        " [&_textarea]:" +
        states.invalid +
        " [&>button]:" +
        states.invalid,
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
