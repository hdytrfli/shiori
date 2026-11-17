import * as React from "react"
import { tv } from "tailwind-variants"

const skeleton = tv({
  base: "animate-pulse rounded-control bg-surface-muted",
})

export function Skeleton({ className }: { className?: string }) {
  return <div className={skeleton({ class: className })} />
}
