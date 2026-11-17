import * as React from "react"

import { Card, CardBody, CardFooter } from "@/components/tremor/card"
import { Popover, PopoverAnchor, PopoverContent } from "@/components/tremor/popover"
import { cn } from "@/lib/format"

type HoverPopoverContextValue = {
  activeId: string | null
  setActiveId: (id: string | null) => void
  close: (id: string) => void
}

const HoverPopoverContext = React.createContext<HoverPopoverContextValue | null>(null)

export function HoverPopoverProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const value = React.useMemo(() => {
    return {
      activeId,
      setActiveId,
      close: (id: string) => {
        setActiveId((current) => {
          return current === id ? null : current
        })
      },
    }
  }, [activeId])
  return <HoverPopoverContext.Provider value={value}>{children}</HoverPopoverContext.Provider>
}

export function HoverPopover({
  id,
  children,
  content,
  footer,
  side = "bottom",
  align = "start",
  delay = 0,
  closeDelay = 100,
  contentClassName,
}: {
  id: string
  children: React.ReactElement
  content: React.ReactNode
  footer: React.ReactNode
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  delay?: number
  closeDelay?: number
  contentClassName?: string
}) {
  const context = React.useContext(HoverPopoverContext)
  if (!context) throw new Error("HoverPopover must be used inside HoverPopoverProvider")

  const openTimer = React.useRef<number | null>(null)
  const closeTimer = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (openTimer.current !== null) window.clearTimeout(openTimer.current)
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    }
  }, [])

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const openNow = () => {
    cancelClose()
    context.setActiveId(id)
  }

  const closeNow = () => {
    context.close(id)
  }

  const scheduleOpen = () => {
    if (openTimer.current !== null) window.clearTimeout(openTimer.current)
    cancelClose()
    if (delay <= 0) {
      openNow()
      return
    }
    openTimer.current = window.setTimeout(() => {
      openTimer.current = null
      openNow()
    }, delay)
  }

  const scheduleClose = () => {
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current)
      openTimer.current = null
    }
    cancelClose()
    if (closeDelay <= 0) {
      closeNow()
      return
    }
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null
      closeNow()
    }, closeDelay)
  }

  const childProps = (children as React.ReactElement<Record<string, unknown>>).props
  const callChild = (name: string, event: unknown) => {
    const handler = childProps[name]
    if (typeof handler === "function") handler(event)
  }

  const anchor = React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
    onMouseEnter: (event: React.MouseEvent) => {
      callChild("onMouseEnter", event)
      scheduleOpen()
    },
    onMouseLeave: (event: React.MouseEvent) => {
      callChild("onMouseLeave", event)
      scheduleClose()
    },
    onFocus: (event: React.FocusEvent) => {
      callChild("onFocus", event)
      scheduleOpen()
    },
    onBlur: (event: React.FocusEvent) => {
      callChild("onBlur", event)
      scheduleClose()
    },
  })

  return (
    <Popover
      open={context.activeId === id}
      onOpenChange={(open) => {
        if (open) context.setActiveId(id)
        else context.close(id)
      }}>
      <PopoverAnchor asChild>{anchor}</PopoverAnchor>
      <PopoverContent
        side={side}
        align={align}
        sideOffset={8}
        collisionPadding={12}
        className={cn(
          "border-0 bg-transparent p-0",
          {
            "pointer-events-auto": context.activeId === id,
            "pointer-events-none": context.activeId !== id,
          },
          contentClassName,
        )}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
        onOpenAutoFocus={(event) => {
          return event.preventDefault()
        }}>
        <Card className="overflow-hidden p-0">
          <CardBody className="border-0 p-4">{content}</CardBody>
          <CardFooter className="border-0 border-t border-line bg-surface-muted px-4 py-2 text-xs text-ink-muted">
            {footer}
          </CardFooter>
        </Card>
      </PopoverContent>
    </Popover>
  )
}
