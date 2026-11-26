import * as React from "react"
import { tv } from "tailwind-variants"

import { radius } from "@/lib/shared-styles"

const skeleton = tv({
  base: ["animate-pulse bg-surface-muted", radius.surface],
})

export function Skeleton({ className }: { className?: string }) {
  return <div className={skeleton({ class: className })} />
}
