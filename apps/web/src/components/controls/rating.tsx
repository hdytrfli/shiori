import { Star } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"
import { states } from "@/lib/shared-styles"

const star = tv({
  base: "shrink-0",
  variants: {
    size: {
      sm: "size-4",
      md: "size-5",
    },
    active: {
      true: "text-amber-500",
      false: "text-subtle",
    },
  },
  defaultVariants: {
    active: false,
    size: "sm",
  },
})

const ratingButton = tv({
  base: "inline-flex items-center justify-center rounded-sm",
  variants: {
    disabled: {
      true: states.disabled.soft,
    },
  },
  defaultVariants: {
    disabled: false,
  },
})

export type RatingSize = "sm" | "md"

const STAR_COUNT = 5

function StarIcon({ active, size }: { active: boolean; size: RatingSize }) {
  return (
    <Star
      className={star({ active, size })}
      fill="currentColor"
      stroke="none"
      strokeWidth={0}
      aria-hidden="true"
    />
  )
}

export function Rating({
  value,
  size = "md",
  showValue = false,
  className,
}: {
  value: number
  size?: RatingSize
  showValue?: boolean
  className?: string
}) {
  const clamped = Math.max(0, Math.min(STAR_COUNT, value))

  return (
    <span
      className={cn("inline-flex items-center gap-1", className)}
      role="img"
      aria-label={clamped + " out of " + STAR_COUNT}>
      <span className="inline-flex items-center gap-0.5">
        {Array.from({ length: STAR_COUNT }, (_, index) => (
          <StarIcon key={index} active={index < clamped} size={size} />
        ))}
      </span>
      {showValue && <span className="text-xs text-ink-muted tabular-nums">{clamped}</span>}
    </span>
  )
}

export function RatingInput({
  value,
  onChange,
  size = "md",
  disabled = false,
  className,
}: {
  value: number
  onChange: (value: number) => void
  size?: RatingSize
  disabled?: boolean
  className?: string
}) {
  const [hovered, setHovered] = React.useState(0)
  const active = hovered || value

  return (
    <div
      className={cn("inline-flex h-9 items-center gap-1", className)}
      role="group"
      aria-label="Rating"
      onMouseLeave={() => {
        return setHovered(0)
      }}>
      <span className="inline-flex items-center gap-0.5">
        {Array.from({ length: STAR_COUNT }, (_, index) => {
          const ratingValue = index + 1
          return (
            <button
              key={ratingValue}
              type="button"
              disabled={disabled}
              onClick={() => {
                return onChange(value === ratingValue ? 0 : ratingValue)
              }}
              onMouseEnter={() => {
                return setHovered(ratingValue)
              }}
              aria-label={"Rate " + ratingValue + " out of " + STAR_COUNT}
              aria-pressed={value === ratingValue}
              className={ratingButton({ disabled })}>
              <StarIcon active={ratingValue <= active} size={size} />
            </button>
          )
        })}
      </span>
      <span className="ml-1 text-xs text-ink-muted tabular-nums">
        {value > 0 ? value + " / " + STAR_COUNT : "Unrated"}
      </span>
    </div>
  )
}
