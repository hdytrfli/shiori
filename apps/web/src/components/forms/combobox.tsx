import { Check, ChevronsUpDown } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { useFieldState } from "@/components/forms/field"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/overlays/popover"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { cn, summarizeSelection } from "@/lib/format"

export interface ComboboxOption<T extends string> {
  value: T
  label: string
  icon?: React.ReactNode
  group?: string
}

interface ComboboxShellProps<T extends string> {
  options: ComboboxOption<T>[]
  selectedValues: T[]
  placeholder: string
  searchPlaceholder: string
  className?: string
  multiple: boolean
  readOnly?: boolean
  disabled?: boolean
  onSelect: (option: ComboboxOption<T>) => void
  onClear?: () => void
}

function ComboboxShell<T extends string>({
  options,
  selectedValues,
  placeholder,
  searchPlaceholder,
  className,
  multiple,
  readOnly = false,
  disabled = false,
  onSelect,
  onClear,
}: ComboboxShellProps<T>) {
  const field = useFieldState()
  const invalid = field?.invalid ?? false
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")

  const selected = options.filter((option) => {
    return selectedValues.includes(option.value)
  })
  const labels = selected.map((option) => {
    return option.label
  })
  let summary = placeholder
  if (multiple) {
    if (labels.length > 0) summary = summarizeSelection(labels)
  } else {
    summary = labels[0] ?? placeholder
  }

  const term = search.trim().toLowerCase()
  const filtered = options.filter((option) => {
    return option.label.toLowerCase().includes(term)
  })

  React.useEffect(() => {
    if (open) return
    setSearch("")
  }, [open])

  if (readOnly) {
    return (
      <div
        aria-readonly="true"
        className={cn(
          "flex w-full items-center rounded-md border border-dashed border-line bg-surface px-3 py-2 text-sm",
          className,
        )}>
        <span
          className={cn("min-w-0 truncate text-left", {
            "text-ink-muted": selected.length === 0,
          })}>
          {summary}
        </span>
      </div>
    )
  }

  const choose = (option: ComboboxOption<T>) => {
    onSelect(option)
    if (!multiple) setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="secondary"
          data-select-trigger
          role="combobox"
          disabled={disabled}
          aria-expanded={open}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={field?.errorId}
          className={cn(
            "w-full justify-between gap-2 font-normal disabled:bg-surface-muted disabled:text-ink-muted",
            { "border-rose-600": invalid },
            className,
          )}>
          <span
            className={cn("min-w-0 truncate text-left", {
              "text-ink-muted": selected.length === 0,
            })}>
            {summary}
          </span>
          <ChevronsUpDown data-select-indicator className="size-4 shrink-0 text-ink-muted" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) border-0 bg-transparent p-0">
        <Card className="flex max-h-60 flex-col">
          <CardBody className="flex min-h-0 flex-1 flex-col p-0">
            <div className="shrink-0 border-b border-line">
              <input
                autoFocus
                value={search}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="w-full bg-transparent px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-muted"
                onChange={(event) => {
                  setSearch(event.target.value)
                }}
                onKeyDown={(event) => {
                  if (multiple) return
                  if (event.key !== "Enter") return
                  event.preventDefault()
                  const first = filtered[0]
                  if (!first) return
                  choose(first)
                }}
              />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-1.5">
              {filtered.map((option, index) => {
                const previous = filtered[index - 1]
                const showGroup = option.group !== undefined && option.group !== previous?.group
                return (
                  <React.Fragment key={option.value}>
                    {showGroup && (
                      <div className="px-2 py-1 text-xs font-medium text-ink-muted">
                        {option.group}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        choose(option)
                      }}
                      className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-ink transition hover:bg-surface-muted">
                      {option.icon}
                      <span className="truncate">{option.label}</span>
                      {selectedValues.includes(option.value) && (
                        <Check className="ml-auto size-4 shrink-0 text-ink" aria-hidden="true" />
                      )}
                    </button>
                  </React.Fragment>
                )
              })}
              {filtered.length === 0 && (
                <div className="px-2 py-6 text-center text-xs text-ink-muted">No matches</div>
              )}
            </div>
          </CardBody>
          <CardFooter className="flex items-center justify-between gap-3 text-xs text-ink-muted">
            <span className="shrink-0">{filtered.length} options</span>
            {multiple && selected.length > 0 && (
              <Button variant="ghost" size="xs" onClick={onClear}>
                Clear
              </Button>
            )}
            {(!multiple || selected.length === 0) && (
              <span className="truncate">{labels[0] ?? "No selection"}</span>
            )}
          </CardFooter>
        </Card>
      </PopoverContent>
    </Popover>
  )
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
    <ComboboxShell
      options={options}
      selectedValues={[value]}
      placeholder={placeholder}
      searchPlaceholder={searchPlaceholder}
      className={className}
      multiple={false}
      readOnly={readOnly}
      disabled={disabled}
      onSelect={(option) => {
        onChange(option.value)
      }}
    />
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
    <ComboboxShell
      options={options}
      selectedValues={value}
      placeholder={placeholder}
      searchPlaceholder={searchPlaceholder}
      className={className}
      multiple
      readOnly={readOnly}
      disabled={disabled}
      onSelect={(option) => {
        if (value.includes(option.value)) {
          onChange(
            value.filter((item) => {
              return item !== option.value
            }),
          )
          return
        }
        onChange([...value, option.value])
      }}
      onClear={() => {
        onChange([])
      }}
    />
  )
}
