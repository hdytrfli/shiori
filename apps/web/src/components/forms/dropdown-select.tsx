import { ChevronDown } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { useFieldState } from "@/components/forms/field"
import {
  DropdownMenu,
  DropdownMenuFooter,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { cn } from "@/lib/format"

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
  const field = useFieldState()
  const invalid = field?.invalid ?? false
  const selected = options.find((option) => {
    return option.value === value
  })

  if (readOnly) {
    return (
      <div
        aria-readonly="true"
        className={cn(
          "flex w-full items-center rounded-md border border-dashed border-line bg-surface px-3 py-2 text-sm",
          className,
        )}>
        <span className={cn("flex min-w-0 items-center gap-2", { "text-ink-muted": !selected })}>
          {selected?.icon}
          <span className="truncate">{selected?.label ?? placeholder}</span>
        </span>
      </div>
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
            "w-full justify-between font-normal focus-visible:border-subtle disabled:bg-surface-muted disabled:text-ink-muted",
            { "border-rose-600": invalid },
            className,
          )}>
          <span className={cn("flex min-w-0 items-center gap-2", { "text-ink-muted": !selected })}>
            {selected?.icon}
            <span className="truncate">{selected?.label ?? placeholder}</span>
          </span>
          <ChevronDown data-select-indicator className="size-4 shrink-0 text-ink-muted" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-(--radix-dropdown-menu-trigger-width)"
        footer={<DropdownMenuFooter>Choose an option</DropdownMenuFooter>}>
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => {
            return onChange(next as T)
          }}>
          {options.map((option, index) => {
            const previous = options[index - 1]
            const showGroup = option.group !== undefined && option.group !== previous?.group
            return (
              <React.Fragment key={option.value}>
                {showGroup && <DropdownMenuLabel>{option.group}</DropdownMenuLabel>}
                <DropdownMenuRadioItem
                  value={option.value}
                  iconType={option.icon ? "none" : "check"}
                  icon={option.icon}>
                  {option.label}
                </DropdownMenuRadioItem>
              </React.Fragment>
            )
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
