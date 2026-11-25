import { ChevronRight, MoreHorizontal } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { cn } from "@/lib/format"

export interface BreadcrumbItem {
  label: string
  href?: string
  icon?: React.ReactNode
}

const MAX_ITEMS = 4

function BreadcrumbContent({ item }: { item: BreadcrumbItem }) {
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      {item.icon && (
        <span aria-hidden="true" className="flex shrink-0 items-center">
          {item.icon}
        </span>
      )}
      <span className="min-w-0 truncate">{item.label}</span>
    </span>
  )
}

export function Breadcrumbs({
  items,
  separator,
  className,
}: {
  items: BreadcrumbItem[]
  separator?: React.ReactNode
  className?: string
}) {
  const first = items[0]
  const previous = items[items.length - 2]
  const current = items[items.length - 1]
  const collapsed =
    items.length > MAX_ITEMS &&
    first !== undefined &&
    previous !== undefined &&
    current !== undefined
  const visible: Array<BreadcrumbItem | "ellipsis"> = collapsed
    ? [first, "ellipsis", previous, current]
    : items
  const hiddenItems = collapsed ? items.slice(1, -2) : []
  const separatorNode = separator ?? (
    <ChevronRight className="size-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
  )

  return (
    <nav aria-label="Breadcrumb" className={cn("min-w-0", className)}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
        {visible.map((item, index) => {
          const isCurrent = index === visible.length - 1

          return (
            <li key={index} className="flex min-w-0 items-center gap-1.5">
              {index > 0 && (
                <span aria-hidden="true" className="flex shrink-0 items-center text-ink-muted">
                  {separatorNode}
                </span>
              )}
              {item === "ellipsis" ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      shape="icon"
                      size="sm"
                      aria-label="Show hidden pages"
                      className="size-6 p-0">
                      <MoreHorizontal className="size-3.5" aria-hidden="true" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    footer={<DropdownMenuFooter>Jump to a page</DropdownMenuFooter>}>
                    <DropdownMenuLabel>Hidden pages</DropdownMenuLabel>
                    {hiddenItems.map((hidden, hiddenIndex) => {
                      return (
                        <DropdownMenuItem
                          key={hiddenIndex}
                          disabled={!hidden.href}
                          onSelect={() => {
                            if (hidden.href) window.location.assign(hidden.href)
                          }}>
                          {hidden.icon && (
                            <span className="flex size-4 shrink-0 items-center">{hidden.icon}</span>
                          )}
                          <span className="truncate">{hidden.label}</span>
                        </DropdownMenuItem>
                      )
                    })}
                    <DropdownMenuSeparator />
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : isCurrent ? (
                <span
                  aria-current="page"
                  className="flex min-w-0 items-center font-medium text-ink">
                  <BreadcrumbContent item={item} />
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  className="flex min-w-0 items-center text-ink-muted transition-colors hover:text-ink">
                  <BreadcrumbContent item={item} />
                </a>
              ) : (
                <span className="flex min-w-0 items-center text-ink-muted">
                  <BreadcrumbContent item={item} />
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
