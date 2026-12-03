import * as React from "react"

export interface SelectOption {
  value: string
  label: string
  icon?: React.ReactNode
  group?: string
}

export interface SelectContextValue {
  options: SelectOption[]
  value: string[]
  selectedOptions: SelectOption[]
  filteredOptions: SelectOption[]
  multiple: boolean
  summary: string
  open: boolean
  setOpen: (open: boolean) => void
  search: string
  setSearch: (search: string) => void
  invalid: boolean
  errorId?: string
  readOnly: boolean
  disabled: boolean
  select: (value: string) => void
  clear: () => void
  listRef: React.RefObject<HTMLDivElement | null>
}

export const SelectContext = React.createContext<SelectContextValue | null>(null)

export function useSelect() {
  const context = React.useContext(SelectContext)
  if (context === null) throw new Error("Select parts must be used inside SelectRoot.")
  return context
}
