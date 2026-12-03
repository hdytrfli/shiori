import * as React from "react"
import { tv } from "tailwind-variants"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/overlays/tooltip"
import { cn } from "@/lib/format"

const slider = tv({
  slots: {
    root: "flex h-6 w-full items-center",
    track: "relative h-3 w-full",
    rail: "pointer-events-none absolute inset-0 rounded-full bg-surface-muted",
    fill: "shiori-slider-fill pointer-events-none absolute inset-y-0 left-0 rounded-full bg-accent-surface",
    input:
      "shiori-slider absolute inset-x-0 -inset-y-1.5 w-full cursor-pointer appearance-none bg-transparent",
  },
  variants: {
    disabled: {
      true: {
        root: "shiori-disabled-soft",
        input: "cursor-default opacity-50",
      },
    },
    readOnly: {
      true: {
        input: "cursor-default",
      },
    },
  },
  defaultVariants: {
    disabled: false,
    readOnly: false,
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
  const stepValue = Number(step) || 1
  const range = highest - lowest
  const percent = range === 0 ? 0 : ((value - lowest) / range) * 100
  const styles = slider({ disabled })
  const root = cn(styles.root(), className)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const [hoverRatio, setHoverRatio] = React.useState<number | null>(null)
  const [focused, setFocused] = React.useState(false)

  const updateHover = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    if (rect.width === 0) return
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    setHoverRatio(ratio)
  }

  const valueAt = (ratio: number) => {
    const raw = lowest + ratio * range
    const stepped = Math.round((raw - lowest) / stepValue) * stepValue + lowest
    return Math.min(highest, Math.max(lowest, Number(stepped.toFixed(10))))
  }

  const tooltipRatio = hoverRatio ?? (focused ? percent / 100 : null)
  const tooltipValue = hoverRatio === null ? value : valueAt(hoverRatio)
  const showValue = tooltipRatio !== null && !disabled

  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip open={showValue}>
        <div
          className={root}
          inert={readOnly ? true : undefined}
          onPointerLeave={() => {
            setHoverRatio(null)
          }}>
          <div
            ref={trackRef}
            className={styles.track()}
            onPointerEnter={updateHover}
            onPointerMove={updateHover}>
            <div className={styles.rail()} />
            <div className={styles.fill()} style={{ width: percent + "%" }} />
            <TooltipTrigger asChild>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 size-3 -translate-x-1/2"
                style={{ left: (tooltipRatio ?? 0) * 100 + "%" }}
              />
            </TooltipTrigger>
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
              className={styles.input({ readOnly })}
              {...props}
              onFocus={(event) => {
                props.onFocus?.(event)
                if (!disabled) setFocused(true)
              }}
              onBlur={(event) => {
                props.onBlur?.(event)
                setFocused(false)
              }}
            />
          </div>
        </div>
        <TooltipContent side="top">{tooltipValue}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
