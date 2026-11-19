import { ChevronDown } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { cn } from "@/lib/format"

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
  className,
}: {
  value: T[]
  onChange: (value: T[]) => void
  options: MultiSelectOption<T>[]
  placeholder?: string
  className?: string
}) {
  const labels = options
    .filter((option) => {
      return value.includes(option.value)
    })
    .map((option) => {
      return option.label
    })
  const summary =
    labels.length === 0
      ? placeholder
      : labels.length > 2
        ? labels.length + " selected"
        : labels.join(", ")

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
          className={cn("w-full justify-between gap-2 font-normal", className)}>
          <span className="min-w-0 truncate text-left">{summary}</span>
          <ChevronDown className="size-4 shrink-0 text-ink-muted" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-(--radix-dropdown-menu-trigger-width)">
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
        <DropdownMenuFooter>
          {value.length > 0 ? value.length + " selected" : "No selection"}
        </DropdownMenuFooter>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
