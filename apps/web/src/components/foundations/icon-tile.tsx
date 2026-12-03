import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"

const iconTile = tv({
  base: cn(
    "inline-flex size-8 shrink-0 items-center justify-center rounded-full",
    "bg-surface-muted text-ink-muted",
  ),
})

export function IconTile({
  icon: Icon,
  className,
}: {
  icon: React.ElementType
  className?: string
}) {
  const styles = iconTile({ class: className })

  return (
    <span className={styles} aria-hidden="true">
      <Icon className="size-4" />
    </span>
  )
}
