import { Ellipsis } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Button } from "@/components/controls/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuFooter,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { useIndicatorTransition } from "@/hooks/use-indicator-transition"

const ELLIPSIS_WIDTH = 48
const GAP = 4
const RAIL_PADDING = 8

const pillTabs = tv({
  slots: {
    root: "flex w-full items-center gap-2",
    rail: "relative inline-flex items-center gap-1 rounded-full bg-surface-muted p-1",
    tab: "relative z-10 shrink-0 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
  },
  variants: {
    active: {
      true: { tab: "text-accent-ink" },
      false: { tab: "text-ink-muted hover:text-ink" },
    },
  },
  defaultVariants: {
    active: false,
  },
})

const pillIndicator = tv({
  base: "absolute inset-y-1 left-0 rounded-full bg-accent-surface",
  variants: {
    animate: {
      true: "transition-all duration-200 ease-out",
    },
    visible: {
      true: "opacity-100",
      false: "opacity-0",
    },
  },
  defaultVariants: {
    animate: false,
    visible: false,
  },
})

const pillOverflow = tv({
  base: "ml-auto",
  variants: {
    active: {
      true: "bg-canvas",
    },
  },
  defaultVariants: {
    active: false,
  },
})

export interface PillTabItem {
  value: string
  label: string
  icon?: React.ReactNode
}

export function PillTabs({
  items,
  value,
  onChange,
  label = "Sections",
}: {
  items: PillTabItem[]
  value: string
  onChange: (value: string) => void
  label?: string
}) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const railRef = React.useRef<HTMLDivElement>(null)
  const tabRefs = React.useRef(new Map<string, HTMLButtonElement | null>())
  const widthCache = React.useRef(new Map<string, number>())
  const [visibleCount, setVisibleCount] = React.useState(items.length)
  const [indicator, setIndicator] = React.useState({ left: 0, width: 0, visible: false })
  const styles = pillTabs()
  const { animate, pause } = useIndicatorTransition()
  const previousValue = React.useRef(value)

  const overflowItems = items.slice(visibleCount)
  const overflowActive = overflowItems.some((item) => item.value === value)

  React.useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const update = () => {
      const containerWidth = root.clientWidth
      const widths = items.map((item) => {
        const element = tabRefs.current.get(item.value)
        const measured = element?.offsetWidth ?? 0
        if (measured > 0) widthCache.current.set(item.value, measured)
        return Math.max(measured, widthCache.current.get(item.value) ?? 0)
      })
      const total =
        widths.reduce((sum, width) => sum + width, GAP * (widths.length - 1)) + RAIL_PADDING

      if (total <= containerWidth) {
        setVisibleCount(items.length)
        return
      }

      let used = 0
      let count = 0
      for (const width of widths) {
        const next = used + (count > 0 ? GAP : 0) + width
        if (next + RAIL_PADDING + GAP + ELLIPSIS_WIDTH > containerWidth) break
        used = next
        count += 1
      }
      setVisibleCount(Math.max(1, count))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(root)
    return () => {
      observer.disconnect()
    }
  }, [items])

  React.useLayoutEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const valueChanged = previousValue.current !== value
    previousValue.current = value
    if (!valueChanged) pause()

    const update = () => {
      const active = rail.querySelector<HTMLElement>("[data-active]")
      if (!active) {
        setIndicator((current) => {
          return current.visible ? { ...current, visible: false } : current
        })
        return
      }
      const railRect = rail.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()
      const next = {
        left: activeRect.left - railRect.left + rail.scrollLeft,
        width: activeRect.width,
        visible: true,
      }
      setIndicator((current) => {
        if (
          current.left === next.left &&
          current.width === next.width &&
          current.visible === next.visible
        ) {
          return current
        }
        return next
      })
    }

    update()
    const handleResize = () => {
      pause()
      update()
    }
    const observer = new ResizeObserver(handleResize)
    observer.observe(rail)
    window.addEventListener("resize", handleResize)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", handleResize)
    }
  }, [value, visibleCount, items.length, pause])

  return (
    <div ref={rootRef} className={styles.root()}>
      <div ref={railRef} className={styles.rail()} role="tablist" aria-label={label}>
        <span
          aria-hidden="true"
          className={pillIndicator({ animate, visible: indicator.visible })}
          style={{
            transform: "translateX(" + indicator.left + "px)",
            width: indicator.width,
          }}
        />
        {items.map((item, index) => {
          const visible = index < visibleCount
          const active = item.value === value
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              aria-selected={active}
              data-active={active && visible ? "" : undefined}
              ref={(element) => {
                tabRefs.current.set(item.value, element)
              }}
              onClick={() => {
                return onChange(item.value)
              }}
              className={pillTabs({ active }).tab({ class: visible ? "" : "hidden" })}>
              <span className="flex items-center gap-1.5">
                {item.icon}
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
      {overflowItems.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              shape="icon"
              size="sm"
              tooltip="More tabs"
              className={pillOverflow({ active: overflowActive })}>
              <Ellipsis aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            footer={<DropdownMenuFooter>More sections</DropdownMenuFooter>}>
            {overflowItems.map((item) => (
              <DropdownMenuItem
                key={item.value}
                icon={item.icon}
                onSelect={() => {
                  return onChange(item.value)
                }}>
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}
