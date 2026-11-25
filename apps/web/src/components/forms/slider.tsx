import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"

const slider = tv({
  slots: {
    root: "flex h-9 w-full items-center",
    track: "relative h-4 w-full",
    rail: "pointer-events-none absolute inset-0 rounded-full bg-surface-muted",
    fill: "torii-slider-fill pointer-events-none absolute inset-y-0 left-0 rounded-full bg-ink",
    input:
      "torii-slider absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent disabled:cursor-default disabled:opacity-50",
  },
})

export function Slider({
  className,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  readOnly = false,
  disabled = false,
  ref,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "onChange" | "value"> & {
  value: number
  onChange: (value: number) => void
  readOnly?: boolean
  disabled?: boolean
}) {
  const lowest = Number(min)
  const highest = Number(max)
  const percent = highest === lowest ? 0 : ((value - lowest) / (highest - lowest)) * 100
  const styles = slider()
  const root = cn(styles.root(), { "opacity-50": disabled }, className)

  return (
    <div className={root}>
      <div className={styles.track()}>
        <div className={styles.rail()} />
        <div className={styles.fill()} style={{ width: percent + "%" }} />
        <input
          ref={ref}
          type="range"
          value={value}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          aria-readonly={readOnly ? true : undefined}
          aria-disabled={disabled ? true : undefined}
          onChange={(event) => {
            if (readOnly || disabled) return
            return onChange(Number(event.target.value))
          }}
          className={cn(styles.input(), { "cursor-default": readOnly })}
          {...props}
        />
      </div>
    </div>
  )
}
