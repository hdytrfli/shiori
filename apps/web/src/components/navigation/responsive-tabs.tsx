import * as React from "react"

import { DropdownSelect } from "@/components/dropdown"
import { TabNavigation, TabNavigationLink } from "@/components/tremor/tab-navigation"

export interface TabItem {
  value: string
  label: string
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
  return (
    <React.Fragment>
      <div className="sm:hidden">
        <DropdownSelect value={value} onChange={onChange} options={items} />
      </div>
      <TabNavigation className="hidden sm:flex" aria-label={label}>
        {items.map((item) => (
          <TabNavigationLink key={item.value} active={value === item.value} asChild>
            <button
              type="button"
              onClick={() => {
                return onChange(item.value)
              }}>
              {item.label}
            </button>
          </TabNavigationLink>
        ))}
      </TabNavigation>
    </React.Fragment>
  )
}
