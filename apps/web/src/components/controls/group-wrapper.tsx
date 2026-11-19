import * as React from "react"
import { tv } from "tailwind-variants"

const groupWrapper = tv({
  base: "torii-group",
})

export function GroupWrapper({ className, role = "group", ...props }: React.ComponentProps<"div">) {
  const styles = groupWrapper({ class: className })
  return <div role={role} className={styles} {...props} />
}
