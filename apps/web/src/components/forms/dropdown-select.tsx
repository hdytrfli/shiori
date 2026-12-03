import { ChevronDown } from "lucide-react"

import {
  SelectBody,
  SelectContent,
  SelectFooter,
  SelectOptions,
  SelectRoot,
  SelectTrigger,
} from "@/components/forms/select"

export function DropdownSelect<T extends string>({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  readOnly = false,
  disabled = false,
  className,
}: {
  value: T
  onChange: (value: T) => void
  options: Array<{ value: T; label: string; icon?: React.ReactNode; group?: string }>
  placeholder?: string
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
        indicator={<ChevronDown data-select-indicator className="shrink-0 text-ink-muted" />}
      />
      {!readOnly && (
        <SelectContent>
          <SelectBody>
            <SelectOptions />
          </SelectBody>
          <SelectFooter>Choose an option</SelectFooter>
        </SelectContent>
      )}
    </SelectRoot>
  )
}
