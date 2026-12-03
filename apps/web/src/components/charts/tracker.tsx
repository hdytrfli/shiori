import * as HoverCardPrimitives from "@radix-ui/react-hover-card"
import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"

const tracker = tv({
  slots: {
    root: "flex h-8 w-full items-center justify-center",
    block: cn(
      "h-full w-3 shrink-0 overflow-hidden px-px transition",
      "first:rounded-l-sm first:pl-0 last:rounded-r-sm last:pr-0",
    ),
    cell: "size-full rounded-xs",
    tooltip: "w-auto rounded-md bg-ink px-2 py-1 text-xs text-canvas",
  },
  variants: {
    hoverEffect: {
      true: { cell: "hover:opacity-50" },
    },
  },
})

export interface TrackerBlockProps {
  key?: string | number
  color?: string
  tooltip?: string
}

function Block({
  color,
  tooltip,
  defaultBackgroundColor,
  hoverEffect,
  open,
  onOpenChange,
}: TrackerBlockProps & {
  defaultBackgroundColor: string
  hoverEffect?: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const styles = tracker({ hoverEffect })

  return (
    <HoverCardPrimitives.Root open={open} onOpenChange={onOpenChange} openDelay={0} closeDelay={0}>
      <HoverCardPrimitives.Trigger onClick={() => onOpenChange(true)} asChild>
        <div className={styles.block()}>
          <div className={styles.cell({ class: color ?? defaultBackgroundColor })} />
        </div>
      </HoverCardPrimitives.Trigger>
      <HoverCardPrimitives.Portal>
        <HoverCardPrimitives.Content
          sideOffset={10}
          side="top"
          align="center"
          avoidCollisions
          className={styles.tooltip()}>
          {tooltip}
        </HoverCardPrimitives.Content>
      </HoverCardPrimitives.Portal>
    </HoverCardPrimitives.Root>
  )
}

export function Tracker({
  data,
  defaultBackgroundColor = "bg-surface-muted",
  hoverEffect,
  className,
  ref,
  ...props
}: React.ComponentProps<"div"> & {
  data: TrackerBlockProps[]
  defaultBackgroundColor?: string
  hoverEffect?: boolean
}) {
  const [activeKey, setActiveKey] = React.useState<string | number | null>(null)
  const styles = tracker({ hoverEffect })

  return (
    <div
      ref={ref}
      className={styles.root({ class: className })}
      onMouseLeave={() => {
        return setActiveKey(null)
      }}
      {...props}>
      {data.map((block, index) => {
        const blockKey = block.key ?? index
        return (
          <Block
            key={blockKey}
            defaultBackgroundColor={defaultBackgroundColor}
            hoverEffect={hoverEffect}
            open={activeKey === blockKey}
            onOpenChange={(open) => {
              return setActiveKey(open ? blockKey : null)
            }}
            {...block}
          />
        )
      })}
    </div>
  )
}
