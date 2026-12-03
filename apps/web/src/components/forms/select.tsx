import { Check, ChevronDown } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Button } from "@/components/controls/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/overlays/popover"
import { CardBody, CardFooter } from "@/components/surfaces/card"
import { useFieldState } from "@/hooks/use-field-state"
import {
  SelectContext,
  useSelect,
  type SelectContextValue,
  type SelectOption as SelectOptionData,
} from "@/hooks/use-select"
import { cn, summarizeSelection } from "@/lib/format"

function getSummary(multiple: boolean, labels: string[], placeholder: string): string {
  if (labels.length === 0) return placeholder
  if (multiple) return summarizeSelection(labels)
  const first = labels[0]
  if (first === undefined) return placeholder
  return first
}

function startsGroup(option: SelectOptionData, previous: SelectOptionData | undefined): boolean {
  if (option.group === undefined) return false
  if (previous === undefined) return true
  return option.group !== previous.group
}

const selectTrigger = tv({
  base: "shiori-field w-full justify-between gap-2 font-normal",
  variants: {
    invalid: {
      true: "border-rose-600",
    },
  },
})

const selectValue = tv({
  base: "min-w-0 truncate text-left",
  variants: {
    muted: {
      true: "text-ink-muted",
    },
  },
})

export function SelectRoot({
  options,
  value,
  onChange,
  multiple = false,
  placeholder = "Select an option",
  invalid: invalidProp,
  readOnly = false,
  disabled = false,
  children,
}: {
  options: SelectOptionData[]
  value: string[]
  onChange: (value: string[]) => void
  multiple?: boolean
  placeholder?: string
  invalid?: boolean
  readOnly?: boolean
  disabled?: boolean
  children: React.ReactNode
}) {
  const fieldState = useFieldState()
  const fieldInvalid = fieldState !== null && fieldState.invalid
  let invalid = fieldInvalid
  if (invalidProp !== undefined) invalid = invalidProp
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const listRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) setSearch("")
  }, [open])

  const selectedOptions = options.filter((option) => {
    return value.includes(option.value)
  })
  const labels = selectedOptions.map((option) => {
    return option.label
  })
  const summary = getSummary(multiple, labels, placeholder)
  const term = search.trim().toLowerCase()
  const filteredOptions = options.filter((option) => {
    return option.label.toLowerCase().includes(term)
  })

  const select = (item: string) => {
    if (multiple) {
      const next = value.includes(item)
        ? value.filter((current) => {
            return current !== item
          })
        : [...value, item]
      onChange(next)
      return
    }
    onChange([item])
    setOpen(false)
  }

  const clear = () => {
    onChange([])
  }

  const context: SelectContextValue = {
    options,
    value,
    selectedOptions,
    filteredOptions,
    multiple,
    summary,
    open,
    setOpen,
    search,
    setSearch,
    invalid,
    errorId: fieldState === null ? undefined : fieldState.errorId,
    readOnly,
    disabled,
    select,
    clear,
    listRef,
  }

  return (
    <SelectContext.Provider value={context}>
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </SelectContext.Provider>
  )
}

export function SelectTrigger({
  className,
  indicator = <ChevronDown data-select-indicator className="shrink-0 text-ink-muted" />,
}: {
  className?: string
  indicator?: React.ReactNode
}) {
  const select = useSelect()
  const firstSelected = select.selectedOptions.at(0)

  if (select.readOnly) {
    return (
      <div
        aria-readonly="true"
        className={cn("shiori-field flex min-h-10 w-full items-center border-dashed", className)}>
        <span
          className={selectValue({
            muted: select.value.length === 0,
            class: "flex items-center gap-2",
          })}>
          {firstSelected && firstSelected.icon}
          <span className="truncate">{select.summary}</span>
        </span>
      </div>
    )
  }

  return (
    <PopoverTrigger asChild>
      <Button
        variant="secondary"
        data-select-trigger
        disabled={select.disabled}
        aria-invalid={select.invalid || undefined}
        aria-describedby={select.errorId}
        className={selectTrigger({ invalid: select.invalid, class: className })}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return
          event.preventDefault()
          select.setOpen(true)
        }}>
        <span
          className={selectValue({
            muted: select.value.length === 0,
            class: "flex items-center gap-2",
          })}>
          {firstSelected && firstSelected.icon}
          <span className="truncate">{select.summary}</span>
        </span>
        {indicator}
      </Button>
    </PopoverTrigger>
  )
}

export function SelectContent({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <PopoverContent
      align="start"
      className={cn("w-(--radix-popover-trigger-width) border-0 bg-transparent p-0", className)}>
      <div className="flex max-h-60 flex-col">{children}</div>
    </PopoverContent>
  )
}

export function SelectBody({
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

export function SelectSearch({ placeholder = "Search…" }: { placeholder?: string }) {
  const select = useSelect()

  return (
    <div className="shrink-0 border-b border-line">
      <input
        autoFocus
        value={select.search}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          "w-full bg-transparent px-3 py-2.5",
          "text-sm text-ink outline-none placeholder:text-ink-muted",
        )}
        onChange={(event) => {
          select.setSearch(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return
          event.preventDefault()
          const list = select.listRef.current
          if (list === null) return
          const first = list.querySelector<HTMLElement>("[role=option]")
          if (first !== null) first.focus()
        }}
      />
    </div>
  )
}

function handleOptionKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return
  const nodes = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[role=option]"))
  if (nodes.length === 0) return
  event.preventDefault()
  const index = nodes.indexOf(document.activeElement as HTMLElement)
  let next = 0
  if (event.key === "End") next = nodes.length - 1
  else if (event.key === "ArrowDown") next = Math.min(nodes.length - 1, index + 1)
  else if (event.key === "ArrowUp") next = Math.max(0, index - 1)
  const node = nodes[next]
  if (node !== undefined) node.focus()
}

export function SelectOptions({
  children,
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  const { filteredOptions, multiple, listRef } = useSelect()

  return (
    <div
      ref={listRef}
      role="listbox"
      aria-multiselectable={multiple || undefined}
      className={cn("min-h-0 flex-1 overflow-y-auto p-1.5", className)}
      onKeyDown={handleOptionKeyDown}>
      {children}
      {children === undefined &&
        filteredOptions.map((option, index) => {
          const previous = filteredOptions[index - 1]
          return (
            <React.Fragment key={option.value}>
              {startsGroup(option, previous) && (
                <div className="shiori-menu-group">{option.group}</div>
              )}
              <SelectOption value={option.value} icon={option.icon}>
                {option.label}
              </SelectOption>
            </React.Fragment>
          )
        })}
      {children === undefined && filteredOptions.length === 0 && (
        <div className="shiori-menu-empty">No matches</div>
      )}
    </div>
  )
}

export function SelectOption({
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
  const select = useSelect()
  const selected = select.value.includes(value)

  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      onClick={() => {
        select.select(value)
      }}
      className={cn("shiori-menu-option", className)}>
      {icon}
      <span className="truncate">{children}</span>
      {selected && <Check className="ml-auto shrink-0 text-accent-surface" aria-hidden="true" />}
    </button>
  )
}

export function SelectFooter({ children }: { children: React.ReactNode }) {
  return (
    <CardFooter className="flex items-center gap-2 text-xs text-ink-muted">{children}</CardFooter>
  )
}

export function SelectSelectionCount({ empty = "No selection" }: { empty?: string }) {
  const select = useSelect()
  if (select.value.length === 0) return <span className="shrink-0">{empty}</span>

  return <span className="shrink-0">{select.value.length + " selected"}</span>
}

export function SelectResultCount({ suffix = "options" }: { suffix?: string }) {
  const select = useSelect()

  return (
    <span className="shrink-0">
      {select.filteredOptions.length} {suffix}
    </span>
  )
}

export function SelectSummary({ className }: { className?: string }) {
  const select = useSelect()

  return <span className={cn("truncate", className)}>{select.summary}</span>
}

export function SelectClear() {
  const select = useSelect()
  if (!select.multiple || select.value.length === 0) return null

  return (
    <Button variant="ghost" size="xs" type="button" onClick={select.clear}>
      Clear
    </Button>
  )
}
