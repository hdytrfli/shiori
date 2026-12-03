import * as React from "react"

import { cn } from "@/lib/format"

export function GroupWrapper({
  className,
  role = "group",
  invalid = false,
  ...props
}: React.ComponentProps<"div"> & { invalid?: boolean }) {
  return (
    <div
      role={role}
      aria-invalid={invalid ? true : undefined}
      data-invalid={invalid ? true : undefined}
      className={cn("shiori-group", className)}
      {...props}
    />
  )
}
