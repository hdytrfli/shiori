import { ChevronDown } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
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
  className,
}: {
  value: T
  onChange: (value: T) => void
  options: Array<{ value: T; label: string; icon?: React.ReactNode; group?: string }>
  className?: string
}) {
  const selected = options.find((option) => {
    return option.value === value
  })
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          className={cn(
            "w-full justify-between font-normal focus-visible:border-subtle",
            className,
          )}>
          <span className="flex min-w-0 items-center gap-2">
            {selected?.icon}
            <span className="truncate">{selected?.label ?? value}</span>
          </span>
          <ChevronDown className="size-4 shrink-0 text-ink-muted" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-(--radix-dropdown-menu-trigger-width)">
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
        <DropdownMenuFooter>Choose an option</DropdownMenuFooter>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
