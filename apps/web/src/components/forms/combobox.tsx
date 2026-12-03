import { ChevronsUpDown } from "lucide-react"

import {
  SelectBody,
  SelectClear,
  SelectContent,
  SelectFooter,
  SelectOptions,
  SelectResultCount,
  SelectRoot,
  SelectSearch,
  SelectSummary,
  SelectTrigger,
} from "@/components/forms/select"

export interface ComboboxOption<T extends string> {
  value: T
  label: string
  icon?: React.ReactNode
  group?: string
}

export function Combobox<T extends string>({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  searchPlaceholder = "Search…",
  readOnly = false,
  disabled = false,
  className,
}: {
  value: T
  onChange: (value: T) => void
  options: ComboboxOption<T>[]
  placeholder?: string
  searchPlaceholder?: string
  readOnly?: boolean
  disabled?: boolean
  className?: string
}) {
  return (
    <SelectRoot
      options={options}
      value={[value]}
      onChange={(next) => {
        onChange(next[0] as T)
      }}
      placeholder={placeholder}
      readOnly={readOnly}
      disabled={disabled}>
      <SelectTrigger
        className={className}
        indicator={<ChevronsUpDown data-select-indicator className="shrink-0 text-ink-muted" />}
      />
      {!readOnly && (
        <SelectContent>
          <SelectBody>
            <SelectSearch placeholder={searchPlaceholder} />
            <SelectOptions />
          </SelectBody>
          <SelectFooter>
            <SelectResultCount />
            <SelectSummary className="truncate" />
            <SelectClear />
          </SelectFooter>
        </SelectContent>
      )}
    </SelectRoot>
  )
}

export function MultiCombobox<T extends string>({
  value,
  onChange,
  options,
  placeholder = "Select options",
  searchPlaceholder = "Search…",
  readOnly = false,
  disabled = false,
  className,
}: {
  value: T[]
  onChange: (value: T[]) => void
  options: ComboboxOption<T>[]
  placeholder?: string
  searchPlaceholder?: string
  readOnly?: boolean
  disabled?: boolean
  className?: string
}) {
  return (
    <SelectRoot
      multiple
      options={options}
      value={value}
      onChange={(next) => {
        onChange(next as T[])
      }}
      placeholder={placeholder}
      readOnly={readOnly}
      disabled={disabled}>
      <SelectTrigger
        className={className}
        indicator={<ChevronsUpDown data-select-indicator className="shrink-0 text-ink-muted" />}
      />
      {!readOnly && (
        <SelectContent>
          <SelectBody>
            <SelectSearch placeholder={searchPlaceholder} />
            <SelectOptions />
          </SelectBody>
          <SelectFooter>
            <SelectResultCount />
            <SelectSummary className="truncate" />
            <SelectClear />
          </SelectFooter>
        </SelectContent>
      )}
    </SelectRoot>
  )
}
