import * as React from "react"
import { tv } from "tailwind-variants"

const slider = tv({
  slots: {
    root: "flex h-9 w-full items-center",
    track: "relative h-2 w-full",
    rail: "pointer-events-none absolute inset-0 rounded-full bg-surface-muted",
    fill: "torii-slider-fill pointer-events-none absolute inset-y-0 left-0 rounded-full bg-ink",
    input:
      "torii-slider absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent disabled:cursor-not-allowed disabled:opacity-50",
  },
})

export function Slider({
  className,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  ref,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "onChange" | "value"> & {
  value: number
  onChange: (value: number) => void
}) {
  const lowest = Number(min)
  const highest = Number(max)
  const percent = highest === lowest ? 0 : ((value - lowest) / (highest - lowest)) * 100
  const styles = slider()

  return (
    <div className={styles.root({ class: className })}>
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
          onChange={(event) => {
            return onChange(Number(event.target.value))
          }}
          className={styles.input()}
          {...props}
        />
      </div>
    </div>
  )
}
