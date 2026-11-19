import { ChevronDown, Plus } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Checkbox } from "@/components/forms/checkbox"
import { PopoverClose } from "@/components/overlays/popover"
import { TablePopover } from "@/components/tables/table-popover"
import { cn } from "@/lib/format"

import type { DataTableFilterConfig } from "./types"

export function DataTableFilter({ filter }: { filter: DataTableFilterConfig }) {
  const [selected, setSelected] = React.useState<string[]>(filter.value)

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
  const labelText =
    labels.length < 3 ? labels.join(", ") : labels[0] + " and " + (labels.length - 1) + " more"

  const reset = () => {
    setSelected([])
    filter.onChange([])
  }

  return (
    <TablePopover
      align="start"
      label={"Filter by " + filter.label}
      className="max-w-(--radix-popover-trigger-width) min-w-(--radix-popover-trigger-width) sm:max-w-56 sm:min-w-56"
      trigger={
        <Button
          type="button"
          variant="secondary"
          className={cn("w-full justify-between gap-x-1.5 font-normal sm:w-fit", {
            "border-dashed text-ink-muted": !active,
          })}>
          <span className="flex min-w-0 items-center gap-x-1.5">
            <span
              aria-hidden="true"
              onClick={(event) => {
                if (!active) return
                event.stopPropagation()
                reset()
              }}>
              <Plus
                className={cn(
                  "size-4 shrink-0 transition",
                  active && "rotate-45 hover:text-rose-600",
                )}
                aria-hidden="true"
              />
            </span>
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
          <ChevronDown className="size-4 shrink-0 text-ink-muted" aria-hidden="true" />
        </Button>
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
      <div className="space-y-2 overflow-y-auto px-2 py-1 sm:max-h-36">
        {filter.options.map((option) => (
          <label key={option.value} className="flex items-center gap-2">
            <Checkbox
              checked={selected.includes(option.value)}
              onCheckedChange={(checked) => {
                setSelected((current) => {
                  if (checked) return [...current, option.value]
                  return current.filter((value) => {
                    return value !== option.value
                  })
                })
              }}
            />
            <span className="text-sm text-ink">{option.label}</span>
          </label>
        ))}
      </div>
    </TablePopover>
  )
}
