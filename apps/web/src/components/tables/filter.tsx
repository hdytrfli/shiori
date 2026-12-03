import { ChevronDown, Plus } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Button } from "@/components/controls/button"
import { Checkbox } from "@/components/forms/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/overlays/popover"
import { CardBody, CardFooter } from "@/components/surfaces/card"
import { FilterContext, useFilter, type FilterContextValue } from "@/hooks/use-filter"
import { cn, summarizeSelection } from "@/lib/format"

import type { DataTableFilterOption } from "./types"

const filterTrigger = tv({
  base: "shiori-field w-full justify-between gap-2 font-normal sm:w-fit",
  variants: {
    invalid: {
      true: "border-rose-600",
    },
    inactive: {
      true: "border-dashed text-ink-muted",
    },
  },
})

const filterIcon = tv({
  base: "size-4 shrink-0 transition",
  variants: {
    active: {
      true: "rotate-45 hover:text-rose-600",
    },
  },
})

const filterValue = tv({
  base: "truncate font-medium text-ink",
  variants: {
    muted: {
      true: "text-ink-muted",
    },
  },
})

function getOptionLabel(options: DataTableFilterOption[], item: string): string {
  const option = options.find((current) => {
    return current.value === item
  })
  if (option === undefined) return item
  return option.label
}

function startsGroup(
  option: DataTableFilterOption,
  previous: DataTableFilterOption | undefined,
): boolean {
  if (option.group === undefined) return false
  if (previous === undefined) return true
  return option.group !== previous.group
}

export function FilterRoot({
  options,
  value,
  onChange,
  invalid = false,
  readOnly = false,
  disabled = false,
  children,
}: {
  options: DataTableFilterOption[]
  value: string[]
  onChange: (value: string[]) => void
  invalid?: boolean
  readOnly?: boolean
  disabled?: boolean
  children: React.ReactNode
}) {
  const [selected, setSelected] = React.useState(value)
  const [search, setSearch] = React.useState("")
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    setSelected(value)
  }, [value])

  const active = value.length > 0
  const labels = value.map((item) => {
    return getOptionLabel(options, item)
  })
  const labelText = summarizeSelection(labels)
  const term = search.trim().toLowerCase()
  const filteredOptions = options.filter((option) => {
    return option.label.toLowerCase().includes(term)
  })

  const toggle = (item: string, checked: boolean) => {
    setSelected((current) => {
      if (checked) return [...current, item]
      return current.filter((value) => {
        return value !== item
      })
    })
  }

  const reset = () => {
    setSelected([])
    setSearch("")
    onChange([])
  }

  const apply = () => {
    onChange(selected)
    setOpen(false)
  }

  const context: FilterContextValue = {
    options,
    selected,
    filteredOptions,
    active,
    labelText,
    invalid,
    disabled,
    readOnly,
    search,
    setSearch,
    toggle,
    reset,
    apply,
  }

  return (
    <FilterContext.Provider value={context}>
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </FilterContext.Provider>
  )
}

export function FilterTrigger({ label, className }: { label: string; className?: string }) {
  const filter = useFilter()

  if (filter.readOnly) {
    return (
      <div
        aria-readonly="true"
        className={cn(
          "shiori-field flex min-h-10 w-full items-center justify-between gap-x-1.5 font-normal sm:w-fit",
          "border-dashed",
          className,
        )}>
        <span className="flex min-w-0 items-center gap-x-1.5">
          {filter.active ? (
            <React.Fragment>
              <span>{label}</span>
              <span className="h-4 w-px bg-line" aria-hidden="true" />
              <span className="truncate font-medium text-ink">{filter.labelText}</span>
            </React.Fragment>
          ) : (
            <span>{label}</span>
          )}
        </span>
      </div>
    )
  }

  return (
    <PopoverTrigger asChild>
      <Button
        type="button"
        variant="secondary"
        disabled={filter.disabled}
        data-select-trigger
        aria-invalid={filter.invalid || undefined}
        className={cn(
          filterTrigger({
            invalid: filter.invalid,
            inactive: !filter.active && !filter.invalid && !filter.disabled,
          }),
          className,
        )}>
        <span className="flex min-w-0 items-center gap-x-1.5">
          <span
            aria-hidden="true"
            data-input-action
            onPointerDown={(event) => {
              if (!filter.active) return
              event.preventDefault()
              event.stopPropagation()
              filter.reset()
            }}
            onClick={(event) => {
              if (!filter.active) return
              event.stopPropagation()
            }}>
            <Plus className={filterIcon({ active: filter.active })} aria-hidden="true" />
          </span>
          {filter.active ? (
            <React.Fragment>
              <span>{label}</span>
              <span className="h-4 w-px bg-line" aria-hidden="true" />
              <span className={filterValue({ muted: filter.disabled })}>{filter.labelText}</span>
            </React.Fragment>
          ) : (
            <span>{label}</span>
          )}
        </span>
        <ChevronDown data-select-indicator className="shrink-0 text-ink-muted" aria-hidden="true" />
      </Button>
    </PopoverTrigger>
  )
}

export function FilterContent({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <PopoverContent
      align="start"
      className={cn("w-auto max-w-md min-w-72 border-0 bg-transparent p-0", className)}>
      <div className="flex max-h-60 flex-col">{children}</div>
    </PopoverContent>
  )
}

export function FilterBody({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <CardBody className={cn("flex min-h-0 flex-1 flex-col p-0", className)}>{children}</CardBody>
  )
}

export function FilterSearch({ placeholder = "Search…" }: { placeholder?: string }) {
  const filter = useFilter()

  return (
    <div className="shrink-0 border-b border-line">
      <input
        value={filter.search}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          "w-full bg-transparent px-3 py-2.5",
          "text-sm text-ink outline-none placeholder:text-ink-muted",
        )}
        onChange={(event) => {
          filter.setSearch(event.target.value)
        }}
      />
    </div>
  )
}

export function FilterOptions({
  children,
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  const filter = useFilter()

  return (
    <div className={cn("min-h-0 flex-1 overflow-y-auto p-1.5", className)}>
      {children}
      {children === undefined &&
        filter.filteredOptions.map((option, index) => {
          const previous = filter.filteredOptions[index - 1]
          return (
            <React.Fragment key={option.value}>
              {startsGroup(option, previous) && (
                <div className="shiori-menu-group">{option.group}</div>
              )}
              <FilterOption value={option.value} icon={option.icon}>
                {option.label}
              </FilterOption>
            </React.Fragment>
          )
        })}
      {children === undefined && filter.filteredOptions.length === 0 && (
        <div className="shiori-menu-empty">No matches</div>
      )}
    </div>
  )
}

export function FilterOption({
  value,
  icon,
  children,
  className,
}: {
  value: string
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  const filter = useFilter()

  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5",
        "text-sm text-ink transition",
        "hover:bg-surface-muted",
        className,
      )}>
      <Checkbox
        checked={filter.selected.includes(value)}
        onCheckedChange={(checked) => {
          filter.toggle(value, checked === true)
        }}
      />
      {icon}
      <span className="truncate">{children}</span>
    </label>
  )
}

export function FilterFooter({ children }: { children: React.ReactNode }) {
  return (
    <CardFooter className="flex items-center gap-2 text-xs text-ink-muted">{children}</CardFooter>
  )
}

export function FilterReset() {
  const filter = useFilter()
  if (!filter.active) return null

  return (
    <Button variant="ghost" size="xs" type="button" onClick={filter.reset}>
      Reset
    </Button>
  )
}

export function FilterApply() {
  const filter = useFilter()

  return (
    <Button type="button" size="xs" className="ml-auto" onClick={filter.apply}>
      Apply
    </Button>
  )
}
