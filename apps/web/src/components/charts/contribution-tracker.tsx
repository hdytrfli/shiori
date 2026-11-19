import * as HoverCardPrimitives from "@radix-ui/react-hover-card"
import * as React from "react"
import { tv } from "tailwind-variants"

const contributionTracker = tv({
  slots: {
    root: "flex w-full justify-center",
    grid: "grid grid-flow-col grid-rows-7 gap-0.5",
    cell: "aspect-square w-full rounded-xs transition-colors",
    tooltip: "w-auto rounded-md bg-ink px-2 py-1 text-xs text-canvas",
    legend: "flex items-center justify-end gap-1.5 text-xs text-ink-muted",
    swatch: "size-3 rounded-xs",
  },
})

const levelClasses = [
  "bg-surface-muted",
  "bg-emerald-200 dark:bg-emerald-900",
  "bg-emerald-300 dark:bg-emerald-800",
  "bg-emerald-400 dark:bg-emerald-700",
  "bg-emerald-500 dark:bg-emerald-600",
]

function levelFor(count: number, max: number): number {
  if (count <= 0) return 0
  const ratio = count / max
  if (ratio <= 0.25) return 1
  if (ratio <= 0.5) return 2
  if (ratio <= 0.75) return 3
  return 4
}

export interface ContributionItem {
  key?: string | number
  count: number
  tooltip?: string
}

function Cell({
  count,
  max,
  tooltip,
  open,
  onOpenChange,
}: ContributionItem & {
  max: number
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const styles = contributionTracker()
  const level = levelClasses[levelFor(count, max)]

  return (
    <HoverCardPrimitives.Root open={open} onOpenChange={onOpenChange} openDelay={0} closeDelay={0}>
      <HoverCardPrimitives.Trigger onClick={() => onOpenChange(true)} asChild>
        <div
          className={styles.cell({ class: level + " hover:opacity-50" })}
          title={tooltip ?? count + " contributions"}
        />
      </HoverCardPrimitives.Trigger>
      <HoverCardPrimitives.Portal>
        <HoverCardPrimitives.Content
          sideOffset={8}
          side="top"
          align="center"
          avoidCollisions
          className={styles.tooltip()}>
          {tooltip ?? count + " contributions"}
        </HoverCardPrimitives.Content>
      </HoverCardPrimitives.Portal>
    </HoverCardPrimitives.Root>
  )
}

export function ContributionTracker({
  data,
  className,
}: {
  data: ContributionItem[]
  className?: string
}) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const max = Math.max(...data.map((item) => item.count), 1)
  const styles = contributionTracker()

  return (
    <div
      className={styles.root({ class: className })}
      onMouseLeave={() => {
        return setActiveIndex(null)
      }}>
      <div className={styles.grid()} style={{ gridAutoColumns: "12px" }}>
        {data.map((item, index) => (
          <Cell
            key={item.key ?? index}
            count={item.count}
            max={max}
            tooltip={item.tooltip}
            open={activeIndex === index}
            onOpenChange={(open) => {
              return setActiveIndex(open ? index : null)
            }}
          />
        ))}
      </div>
    </div>
  )
}

export function ContributionTrackerLegend() {
  const styles = contributionTracker()

  return (
    <div className={styles.legend()}>
      <span>Less</span>
      {levelClasses.map((level) => (
        <span key={level} className={styles.swatch({ class: level })} />
      ))}
      <span>More</span>
    </div>
  )
}
