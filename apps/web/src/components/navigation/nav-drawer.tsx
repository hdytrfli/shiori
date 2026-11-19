import * as React from "react"

import { Drawer, DrawerContent, DrawerFooter } from "@/components/overlays/drawer"

export function NavDrawer({
  open,
  onOpenChange,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent variant="nav" aria-label="Navigation">
        {children}
        <DrawerFooter className="mt-auto">
          <span className="text-xs text-ink-muted">Shiori · book workspace</span>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
