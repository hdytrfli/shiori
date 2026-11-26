import * as React from "react"
import { tv } from "tailwind-variants"

import { Checkbox } from "@/components/forms/checkbox"
import { RadioItem } from "@/components/forms/radio"
import { Switch } from "@/components/forms/switch"
import { cn } from "@/lib/format"
import { radius, states } from "@/lib/shared-styles"

const optionCard = tv({
  base: ["flex items-start justify-between gap-4 p-4 transition", radius.surface],
  variants: {
    checked: {
      true: "bg-surface-muted",
    },
    disabled: {
      true: "cursor-default",
    },
    readOnly: {
      true: "cursor-default",
    },
  },
  compoundVariants: [
    {
      readOnly: false,
      disabled: false,
      class: cn("cursor-pointer", states.hover.surface),
    },
    {
      readOnly: true,
      disabled: false,
      checked: false,
      class: cn("border border-line", states.readOnly.base),
    },
  ],
  defaultVariants: {
    checked: false,
    disabled: false,
    readOnly: false,
  },
})

export function OptionCard({
  control = "checkbox",
  checked,
  onChange,
  title,
  description,
  value,
  disabled = false,
  readOnly = false,
  className,
}: {
  control?: "checkbox" | "switch" | "radio"
  checked: boolean
  onChange: (checked: boolean) => void
  title: string
  description?: string
  value?: string
  disabled?: boolean
  readOnly?: boolean
  className?: string
}) {
  const styles = optionCard({ checked, disabled, readOnly, class: className })
  const titleId = React.useId()
  const descriptionId = React.useId()
  const describedBy = description ? descriptionId : undefined

  const activate = () => {
    if (disabled || readOnly) return
    if (control === "radio") {
      onChange(true)
      return
    }
    onChange(!checked)
  }

  return (
    <div
      aria-readonly={readOnly ? true : undefined}
      className={styles}
      onClick={(event) => {
        event.stopPropagation()
        activate()
      }}>
      <div className="min-w-0">
        <div id={titleId} className="text-sm font-medium text-ink">
          {title}
        </div>
        {description && (
          <div id={descriptionId} className="mt-0.5 text-xs leading-5 text-ink-muted">
            {description}
          </div>
        )}
      </div>
      <div
        className={cn("flex shrink-0 items-center", { "pointer-events-none": readOnly })}
        onClick={(event) => {
          event.stopPropagation()
        }}>
        {control === "checkbox" && (
          <Checkbox
            checked={checked}
            disabled={disabled}
            aria-labelledby={titleId}
            aria-describedby={describedBy}
            onCheckedChange={(next) => {
              onChange(next === true)
            }}
          />
        )}
        {control === "switch" && (
          <Switch
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            aria-labelledby={titleId}
            aria-describedby={describedBy}
          />
        )}
        {control === "radio" && (
          <RadioItem
            value={value ?? ""}
            disabled={disabled}
            aria-labelledby={titleId}
            aria-describedby={describedBy}
          />
        )}
      </div>
    </div>
  )
}
