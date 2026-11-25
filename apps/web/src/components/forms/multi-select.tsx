import { ChevronDown } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { useFieldState } from "@/components/forms/field"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { cn, summarizeSelection } from "@/lib/format"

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
  const field = useFieldState()
  const invalid = field?.invalid ?? false
  const labels = options
    .filter((option) => {
      return value.includes(option.value)
    })
    .map((option) => {
      return option.label
    })
  const summary = labels.length === 0 ? placeholder : summarizeSelection(labels)

  if (readOnly) {
    return (
      <div
        aria-readonly="true"
        className={cn(
          "flex w-full items-center rounded-md border border-dashed border-line bg-surface px-3 py-2 text-sm",
          className,
        )}>
        <span
          className={cn("min-w-0 truncate text-left", { "text-ink-muted": labels.length === 0 })}>
          {summary}
        </span>
      </div>
    )
  }

  const toggle = (optionValue: T, checked: boolean) => {
    if (checked) {
      onChange([...value, optionValue])
      return
    }
    onChange(
      value.filter((item) => {
        return item !== optionValue
      }),
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          data-select-trigger
          disabled={disabled}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={field?.errorId}
          className={cn(
            "w-full justify-between gap-2 font-normal disabled:bg-surface-muted disabled:text-ink-muted",
            { "border-rose-600": invalid },
            className,
          )}>
          <span className="min-w-0 truncate text-left">{summary}</span>
          <ChevronDown data-select-indicator className="size-4 shrink-0 text-ink-muted" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-(--radix-dropdown-menu-trigger-width)"
        footer={
          <DropdownMenuFooter>
            {value.length > 0 ? value.length + " selected" : "No selection"}
          </DropdownMenuFooter>
        }>
        {options.map((option, index) => {
          const previous = options[index - 1]
          const showGroup = option.group !== undefined && option.group !== previous?.group
          return (
            <React.Fragment key={option.value}>
              {showGroup && <DropdownMenuLabel>{option.group}</DropdownMenuLabel>}
              <DropdownMenuCheckboxItem
                checked={value.includes(option.value)}
                icon={option.icon}
                onSelect={(event) => {
                  event.preventDefault()
                }}
                onCheckedChange={(checked) => {
                  toggle(option.value, checked === true)
                }}>
                {option.label}
              </DropdownMenuCheckboxItem>
            </React.Fragment>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
