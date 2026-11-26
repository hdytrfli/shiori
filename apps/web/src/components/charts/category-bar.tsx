import * as React from "react"

import { cn } from "@/lib/format"

const colors: Record<string, string> = {
  blue: "bg-ink",
  lightGray: "bg-subtle",
  red: "bg-rose-600",
  emerald: "bg-emerald-500",
  yellow: "bg-amber-500",
}

export function CategoryBar({
  values,
  colors: keys = ["blue", "lightGray", "red"],
  className,
}: {
  values: number[]
  colors?: string[]
  className?: string
}) {
  const total =
    values.reduce((sum, value) => {
      return sum + value
    }, 0) || 1
  return (
    <div className={cn("flex h-2 w-full overflow-hidden rounded-sm", className)}>
      {values.map((value, index) => (
        <div
          key={index}
          className={cn("h-full", colors[keys[index] ?? "lightGray"] ?? "bg-ink-muted")}
          style={{ width: (value / total) * 100 + "%" }}
        />
      ))}
    </div>
  )
}
