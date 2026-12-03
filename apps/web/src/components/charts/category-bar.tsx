import * as React from "react"

import { getColorClassName, type AvailableChartColorsKeys } from "@/lib/chart-utils"
import { cn } from "@/lib/format"

export interface CategoryBarSegment {
  label?: string
  value: number
  color?: AvailableChartColorsKeys
}

const defaultColors: AvailableChartColorsKeys[] = ["blue", "lightGray", "red"]

export function CategoryBar({
  segments,
  colors = defaultColors,
  className,
}: {
  segments: CategoryBarSegment[]
  colors?: AvailableChartColorsKeys[]
  className?: string
}) {
  return (
    <div className={cn("flex h-2 w-full gap-0.5", className)}>
      {segments.map((segment, index) => {
        const color = segment.color ?? colors[index % colors.length] ?? "gray"
        return (
          <div
            key={segment.label ?? index}
            className={cn("h-full rounded-full", getColorClassName(color, "bg"))}
            style={{ flexBasis: 0, flexGrow: Math.max(segment.value, 0) }}
          />
        )
      })}
    </div>
  )
}
