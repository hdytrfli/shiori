import * as React from "react"

export const catalogTabs = [
  { id: "foundations", label: "Foundations" },
  { id: "controls", label: "Controls" },
  { id: "forms", label: "Forms" },
  { id: "groups", label: "Groups" },
  { id: "display", label: "Display" },
  { id: "navigation", label: "Navigation" },
  { id: "stepper", label: "Stepper" },
  { id: "charts", label: "Charts" },
  { id: "surfaces", label: "Surfaces" },
  { id: "overlays", label: "Overlays" },
  { id: "tables", label: "Tables" },
  { id: "drag-and-drop", label: "Drag & drop" },
  { id: "layout", label: "Layout" },
] as const

export function CatalogItem({
  name,
  excerpt,
  children,
}: {
  name: string
  excerpt: string
  children: React.ReactNode
}) {
  return (
    <div className="p-4">
      <div className="text-sm font-medium text-ink">{name}</div>
      <p className="mt-1 text-xs leading-5 text-ink-muted">{excerpt}</p>
      <div className="mt-4 min-w-0">{children}</div>
    </div>
  )
}

export function CatalogGroup({ children }: { children: React.ReactNode }) {
  return <div className="space-y-3">{children}</div>
}
