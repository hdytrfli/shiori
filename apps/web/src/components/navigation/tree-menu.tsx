import { ChevronRight } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Badge } from "@/components/display/badge"
import { cn } from "@/lib/format"
import { states } from "@/lib/shared-styles"

const tree = tv({
  slots: {
    root: "space-y-0.5",
    group: "mt-0.5 ml-3.5 space-y-0.5 border-l border-line pl-2",
    button: cn(
      "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-ink-muted transition outline-none select-none",
      states.hover.emphasis,
    ),
    chevron: "size-4 shrink-0 text-ink-muted transition-transform duration-150",
    spacer: "size-4 shrink-0",
    label: "min-w-0 flex-1 truncate",
  },
  variants: {
    open: {
      true: { chevron: "rotate-90" },
    },
    active: {
      true: { button: "bg-surface-muted text-ink" },
    },
  },
  defaultVariants: {
    open: false,
    active: false,
  },
})

type TreeMenuType = "single" | "multiple"

interface TreeMenuContextValue {
  type: TreeMenuType
  openValues: string[]
  activeValue?: string
  setOpen: (value: string, open: boolean) => void
  toggle: (value: string) => void
}

const TreeMenuContext = React.createContext<TreeMenuContextValue | null>(null)

function useTreeMenu(): TreeMenuContextValue {
  const context = React.useContext(TreeMenuContext)
  if (!context) throw new Error("TreeMenuItem must be used inside TreeMenu")
  return context
}

export function TreeMenu({
  type = "multiple",
  defaultOpen = [],
  open: controlledOpen,
  onOpenChange,
  activeValue,
  className,
  children,
  ...props
}: React.ComponentProps<"ul"> & {
  type?: TreeMenuType
  defaultOpen?: string[]
  open?: string[]
  onOpenChange?: (open: string[]) => void
  activeValue?: string
}) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const openValues = controlledOpen ?? internalOpen
  const styles = tree({ class: className })

  const commit = (next: string[]) => {
    if (controlledOpen === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const setOpen = (value: string, nextOpen: boolean) => {
    const isOpen = openValues.includes(value)
    if (nextOpen === isOpen) return
    if (!nextOpen) {
      commit(
        openValues.filter((item) => {
          return item !== value
        }),
      )
      return
    }
    if (type === "single") {
      commit([value])
      return
    }
    commit([...openValues, value])
  }

  const toggle = (value: string) => {
    setOpen(value, !openValues.includes(value))
  }

  const contextValue: TreeMenuContextValue = { type, openValues, activeValue, setOpen, toggle }

  return (
    <TreeMenuContext.Provider value={contextValue}>
      <ul role="tree" className={styles.root()} {...props}>
        {children}
      </ul>
    </TreeMenuContext.Provider>
  )
}

export function TreeMenuItem({
  value,
  label,
  icon,
  badge,
  onSelect,
  className,
  children,
}: {
  value: string
  label: string
  icon?: React.ReactNode
  badge?: React.ReactNode
  onSelect?: () => void
  className?: string
  children?: React.ReactNode
}) {
  const context = useTreeMenu()
  const hasChildren = React.Children.count(children) > 0
  const isOpen = context.openValues.includes(value)
  const isActive = context.activeValue === value
  const styles = tree({ open: isOpen, active: isActive })

  const onActivate = () => {
    if (hasChildren) {
      context.toggle(value)
      return
    }
    onSelect?.()
  }

  return (
    <li role="none">
      <button
        type="button"
        role="treeitem"
        aria-expanded={hasChildren ? isOpen : undefined}
        aria-current={isActive ? "page" : undefined}
        onClick={onActivate}
        onKeyDown={(event) => {
          if (!hasChildren) return
          if (event.key === "ArrowRight") {
            event.preventDefault()
            context.setOpen(value, true)
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault()
            context.setOpen(value, false)
          }
        }}
        className={styles.button({ class: className })}>
        {hasChildren ? (
          <ChevronRight className={styles.chevron()} aria-hidden="true" />
        ) : (
          <span className={styles.spacer()} aria-hidden="true" />
        )}
        {icon}
        <span className={styles.label()}>{label}</span>
        {badge !== undefined && (
          <Badge
            variant="neutral"
            className="shrink-0 px-1.5 py-0 text-xs font-normal tabular-nums">
            {badge}
          </Badge>
        )}
      </button>
      {hasChildren && (
        <div className="torii-tree-group" data-open={isOpen}>
          <div className="overflow-hidden" inert={!isOpen} aria-hidden={!isOpen}>
            <ul role="group" className={styles.group()}>
              {children}
            </ul>
          </div>
        </div>
      )}
    </li>
  )
}
