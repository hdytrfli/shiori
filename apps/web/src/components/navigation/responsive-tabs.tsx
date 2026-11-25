import { Ellipsis } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { TabNavigation, TabNavigationLink } from "@/components/navigation/tab-navigation"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuFooter,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { cn } from "@/lib/format"

const ELLIPSIS_WIDTH = 44

export interface TabItem {
  value: string
  label: string
  icon?: React.ReactNode
}

export function ResponsiveTabs({
  items,
  value,
  onChange,
  label = "Section",
}: {
  items: TabItem[]
  value: string
  onChange: (value: string) => void
  label?: string
}) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const tabRefs = React.useRef(new Map<string, HTMLButtonElement | null>())
  const widthCache = React.useRef(new Map<string, number>())
  const [visibleCount, setVisibleCount] = React.useState(items.length)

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
      const total = widths.reduce((sum, width) => sum + width, 0)

      if (total <= containerWidth) {
        setVisibleCount(items.length)
        return
      }

      let used = 0
      let count = 0
      for (const width of widths) {
        if (used + width + ELLIPSIS_WIDTH > containerWidth) break
        used += width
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

  return (
    <TabNavigation ref={rootRef} className="flex w-full" aria-label={label}>
      {items.map((item, index) => {
        const visible = index < visibleCount
        const active = value === item.value
        return (
          <TabNavigationLink key={item.value} active={active && visible} asChild>
            <button
              type="button"
              ref={(element) => {
                tabRefs.current.set(item.value, element)
              }}
              className={cn({ hidden: !visible })}
              onClick={() => {
                return onChange(item.value)
              }}>
              <span className="flex items-center gap-1.5">
                {item.icon}
                {item.label}
              </span>
            </button>
          </TabNavigationLink>
        )
      })}
      {overflowItems.length > 0 && (
        <li className="ml-auto flex items-center pl-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                shape="icon"
                size="sm"
                tooltip="More tabs"
                className={cn({ "bg-surface-muted": overflowActive })}>
                <Ellipsis className="size-4" aria-hidden="true" />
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
        </li>
      )}
    </TabNavigation>
  )
}
