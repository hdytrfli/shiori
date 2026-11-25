import { Check, ChevronDown, Plus } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Checkbox } from "@/components/forms/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/overlays/popover"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { TablePopover } from "@/components/tables/table-popover"
import { cn, summarizeSelection } from "@/lib/format"

import type { DataTableFilterConfig } from "./types"

function FilterTrigger({
  label,
  active,
  labelText,
  invalid,
  disabled = false,
  onReset,
  ref,
  ...props
}: {
  label: string
  active: boolean
  labelText: string
  invalid: boolean
  disabled?: boolean
  onReset: () => void
  ref?: React.Ref<HTMLButtonElement>
} & React.ComponentProps<typeof Button>) {
  return (
    <Button
      {...props}
      ref={ref}
      type="button"
      variant="secondary"
      disabled={disabled}
      data-select-trigger
      aria-invalid={invalid ? true : undefined}
      className={cn("w-full justify-between gap-x-1.5 font-normal sm:w-fit", {
        "border-rose-600": invalid,
        "border-dashed text-ink-muted": !active && !invalid && !disabled,
      })}>
      <span className="flex min-w-0 items-center gap-x-1.5">
        <span
          aria-hidden="true"
          data-input-action
          onPointerDown={(event) => {
            if (!active) return
            event.preventDefault()
            event.stopPropagation()
            onReset()
          }}
          onClick={(event) => {
            if (!active) return
            event.stopPropagation()
          }}>
          <Plus
            className={cn("size-4 shrink-0 transition", active && "rotate-45 hover:text-rose-600")}
            aria-hidden="true"
          />
        </span>
        {active ? (
          <React.Fragment>
            <span>{label}</span>
            <span className="h-4 w-px bg-line" aria-hidden="true" />
            <span
              className={cn("truncate font-medium", {
                "text-ink": !disabled,
                "text-ink-muted": disabled,
              })}>
              {labelText}
            </span>
          </React.Fragment>
        ) : (
          <span>{label}</span>
        )}
      </span>
      <ChevronDown
        data-select-indicator
        className="size-4 shrink-0 text-ink-muted"
        aria-hidden="true"
      />
    </Button>
  )
}

function FilterCheckboxList({
  options,
  selected,
  onToggle,
}: {
  options: DataTableFilterConfig["options"]
  selected: string[]
  onToggle: (value: string, checked: boolean) => void
}) {
  return (
    <div className="space-y-2">
      {options.map((option) => {
        return (
          <label key={option.value} className="flex items-center gap-2">
            <Checkbox
              checked={selected.includes(option.value)}
              onCheckedChange={(checked) => {
                onToggle(option.value, checked === true)
              }}
            />
            <span className="text-sm text-ink">{option.label}</span>
          </label>
        )
      })}
    </div>
  )
}

export function DataTableFilter({
  filter,
  invalid = false,
  readOnly = false,
  disabled = false,
  variant = "checkbox",
}: {
  filter: DataTableFilterConfig
  invalid?: boolean
  readOnly?: boolean
  disabled?: boolean
  variant?: "checkbox" | "multi" | "combobox"
}) {
  const [selected, setSelected] = React.useState<string[]>(filter.value)
  const [search, setSearch] = React.useState("")
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    setSelected(filter.value)
  }, [filter.value])

  const active = filter.value.length > 0
  const labels = filter.value.map((value) => {
    return (
      filter.options.find((option) => {
        return option.value === value
      })?.label ?? value
    )
  })
  const labelText = summarizeSelection(labels)
  const filteredOptions = filter.options.filter((option) => {
    return option.label.toLowerCase().includes(search.trim().toLowerCase())
  })

  const toggleOption = (value: string, checked: boolean) => {
    setSelected((current) => {
      if (checked) return [...current, value]
      return current.filter((item) => {
        return item !== value
      })
    })
  }

  const reset = () => {
    setSelected([])
    setSearch("")
    filter.onChange([])
  }

  if (readOnly) {
    return (
      <div
        aria-readonly="true"
        className="flex w-full items-center justify-between gap-x-1.5 rounded-md border border-dashed border-line bg-surface px-3 py-2 text-sm font-normal sm:w-fit">
        <span className="flex min-w-0 items-center gap-x-1.5">
          {active ? (
            <React.Fragment>
              <span>{filter.label}</span>
              <span className="h-4 w-px bg-line" aria-hidden="true" />
              <span className="truncate font-medium text-ink">{labelText}</span>
            </React.Fragment>
          ) : (
            <span>{filter.label}</span>
          )}
        </span>
      </div>
    )
  }

  if (variant === "multi") {
    return (
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <FilterTrigger
            label={filter.label}
            active={active}
            labelText={labelText}
            invalid={invalid}
            disabled={disabled}
            onReset={reset}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-auto max-w-md min-w-72"
          footer={
            <DropdownMenuFooter className="flex items-center gap-2">
              {selected.length > 0 && (
                <Button variant="ghost" size="sm" type="button" onClick={reset}>
                  Reset
                </Button>
              )}
              <Button
                type="button"
                size="sm"
                className="ml-auto"
                onClick={() => {
                  filter.onChange(selected)
                  setOpen(false)
                }}>
                Apply
              </Button>
            </DropdownMenuFooter>
          }>
          {filter.options.map((option) => {
            return (
              <DropdownMenuCheckboxItem
                key={option.value}
                checked={selected.includes(option.value)}
                icon={option.icon}
                onSelect={(event) => {
                  event.preventDefault()
                }}
                onCheckedChange={(checked) => {
                  toggleOption(option.value, checked)
                }}>
                {option.label}
              </DropdownMenuCheckboxItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  if (variant === "combobox") {
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <FilterTrigger
            label={filter.label}
            active={active}
            labelText={labelText}
            invalid={invalid}
            disabled={disabled}
            onReset={reset}
          />
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-auto max-w-md min-w-72 border-0 bg-transparent p-0">
          <Card className="flex max-h-60 flex-col">
            <CardBody className="flex min-h-0 flex-1 flex-col p-0">
              <div className="shrink-0 border-b border-line">
                <input
                  value={search}
                  placeholder={"Search " + filter.label.toLowerCase() + "…"}
                  aria-label={"Search " + filter.label}
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-muted"
                  onChange={(event) => {
                    setSearch(event.target.value)
                  }}
                />
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto p-1.5">
                {filteredOptions.map((option, index) => {
                  const previous = filteredOptions[index - 1]
                  const showGroup = option.group !== undefined && option.group !== previous?.group
                  const selectedOption = selected.includes(option.value)

                  return (
                    <React.Fragment key={option.value}>
                      {showGroup && (
                        <div className="px-2 py-1 text-xs font-medium text-ink-muted">
                          {option.group}
                        </div>
                      )}
                      <button
                        type="button"
                        aria-pressed={selectedOption}
                        onClick={() => {
                          toggleOption(option.value, !selectedOption)
                        }}
                        className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-ink transition hover:bg-surface-muted">
                        {option.icon}
                        <span className="truncate">{option.label}</span>
                        {selectedOption && (
                          <Check className="ml-auto size-4 shrink-0 text-ink" aria-hidden="true" />
                        )}
                      </button>
                    </React.Fragment>
                  )
                })}
                {filteredOptions.length === 0 && (
                  <div className="px-2 py-6 text-center text-xs text-ink-muted">No matches</div>
                )}
              </div>
            </CardBody>
            <CardFooter className="flex items-center gap-2 text-xs text-ink-muted">
              {selected.length > 0 && (
                <Button variant="ghost" size="sm" type="button" onClick={reset}>
                  Reset
                </Button>
              )}
              <Button
                type="button"
                size="sm"
                className="ml-auto"
                onClick={() => {
                  filter.onChange(selected)
                  setOpen(false)
                }}>
                Apply
              </Button>
            </CardFooter>
          </Card>
        </PopoverContent>
      </Popover>
    )
  }

  return (
    <TablePopover
      align="start"
      label={"Filter by " + filter.label}
      className="w-auto max-w-md min-w-72"
      trigger={
        <FilterTrigger
          label={filter.label}
          active={active}
          labelText={labelText}
          invalid={invalid}
          disabled={disabled}
          onReset={reset}
        />
      }
      actions={
        <React.Fragment>
          {active && (
            <Button variant="ghost" size="sm" type="button" onClick={reset}>
              Reset
            </Button>
          )}
          <PopoverClose asChild>
            <Button
              type="button"
              size="sm"
              className="ml-auto"
              onClick={() => {
                return filter.onChange(selected.length > 0 ? selected : [])
              }}>
              Apply
            </Button>
          </PopoverClose>
        </React.Fragment>
      }>
      <div className="px-2 py-1">
        <FilterCheckboxList options={filter.options} selected={selected} onToggle={toggleOption} />
      </div>
    </TablePopover>
  )
}
