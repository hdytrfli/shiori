import * as React from "react"

import { Drawer, DrawerContent, DrawerFooter } from "@/components/overlays/drawer"

export function NavDrawer({
  open,
  onOpenChange,
  footer,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  footer?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent variant="nav" aria-label="Navigation">
        {children}
        {footer && <DrawerFooter className="mt-auto text-xs text-ink-muted">{footer}</DrawerFooter>}
      </DrawerContent>
    </Drawer>
  )
}
