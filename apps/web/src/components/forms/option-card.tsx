import * as React from "react"
import { tv } from "tailwind-variants"

import { Checkbox } from "@/components/forms/checkbox"
import { RadioItem } from "@/components/forms/radio"
import { Switch } from "@/components/forms/switch"

const optionCardControl = tv({
  base: "flex shrink-0 items-center",
  variants: {
    readOnly: {
      true: "pointer-events-none",
    },
  },
})

const optionCard = tv({
  base: "flex items-start justify-between gap-4 rounded-lg p-4 transition",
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
      class: "cursor-pointer hover:bg-surface-muted",
    },
    {
      readOnly: true,
      disabled: false,
      checked: false,
      class: "border border-line border-dashed",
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
      inert={readOnly ? true : undefined}
      className={styles}
      onClick={(event) => {
        event.stopPropagation()
        activate()
      }}>
      <div className="min-w-0 space-y-0.5">
        <div id={titleId} className="text-sm font-medium text-ink">
          {title}
        </div>
        {description && (
          <div id={descriptionId} className="text-xs leading-5 text-ink-muted">
            {description}
          </div>
        )}
      </div>
      <div
        className={optionCardControl({ readOnly })}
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
