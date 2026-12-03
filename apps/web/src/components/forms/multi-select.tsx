import { ChevronDown } from "lucide-react"

import {
  SelectBody,
  SelectContent,
  SelectFooter,
  SelectOptions,
  SelectRoot,
  SelectSelectionCount,
  SelectTrigger,
} from "@/components/forms/select"

export interface MultiSelectOption<T extends string> {
  value: T
  label: string
  icon?: React.ReactNode
  group?: string
}

export function MultiSelect<T extends string>({
  value,
  onChange,
  options,
  placeholder = "Select options",
  readOnly = false,
  disabled = false,
  className,
}: {
  value: T[]
  onChange: (value: T[]) => void
  options: MultiSelectOption<T>[]
  placeholder?: string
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
        indicator={<ChevronDown data-select-indicator className="shrink-0 text-ink-muted" />}
      />
      {!readOnly && (
        <SelectContent>
          <SelectBody>
            <SelectOptions />
          </SelectBody>
          <SelectFooter>
            <SelectSelectionCount />
          </SelectFooter>
        </SelectContent>
      )}
    </SelectRoot>
  )
}
