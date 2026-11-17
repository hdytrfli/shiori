import * as React from "react"

import { Drawer, DrawerContent } from "@/components/tremor/drawer"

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
      </DrawerContent>
    </Drawer>
  )
}
