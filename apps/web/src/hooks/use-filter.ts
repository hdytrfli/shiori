import * as React from "react"

import type { DataTableFilterOption } from "@/components/tables/types"

export interface FilterContextValue {
  options: DataTableFilterOption[]
  selected: string[]
  filteredOptions: DataTableFilterOption[]
  active: boolean
  labelText: string
  invalid: boolean
  disabled: boolean
  readOnly: boolean
  search: string
  setSearch: (search: string) => void
  toggle: (value: string, checked: boolean) => void
  reset: () => void
  apply: () => void
}

export const FilterContext = React.createContext<FilterContextValue | null>(null)

export function useFilter() {
  const context = React.useContext(FilterContext)
  if (context === null) throw new Error("Filter parts must be used inside FilterRoot.")
  return context
}
