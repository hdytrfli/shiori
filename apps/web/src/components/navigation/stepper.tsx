import { Check, ChevronDown } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { useStepper } from "@/hooks/use-stepper"
import { cn } from "@/lib/format"

export type StepperOrientation = "horizontal" | "vertical"
export type StepperVariant = "number" | "icon"
export type StepperTone = "accent" | "success" | "warning" | "neutral"

export type StepperStep = {
  value: string
  title: string
  description?: string
  icon?: React.ElementType
  content?: React.ReactNode
  disabled?: boolean
}

const indicator = tv({
  base: "flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-colors",
  variants: {
    active: {
      true: "border-transparent",
      false: "border-line bg-surface text-ink-muted",
    },
  },
  defaultVariants: { active: false },
})

const activeTone: Record<StepperTone, string> = {
  accent: "bg-accent-surface text-accent-ink",
  success: "bg-emerald-500/15 text-emerald-500",
  warning: "bg-amber-500/15 text-amber-500",
  neutral: "bg-ink text-canvas",
}

const completeBar: Record<StepperTone, string> = {
  accent: "bg-accent-surface",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  neutral: "bg-ink",
}

function stepStatus(index: number, currentIndex: number) {
  if (index < currentIndex) return "complete"
  if (index === currentIndex) return "current"
  return "upcoming"
}

export function Stepper({
  steps,
  value,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  variant = "number",
  tone = "accent",
  collapsible = false,
  label = "Progress",
  className,
}: {
  steps: StepperStep[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: StepperOrientation
  variant?: StepperVariant
  tone?: StepperTone
  collapsible?: boolean
  label?: string
  className?: string
}) {
  const stepValues = steps.map((step) => {
    return step.value
  })
  const stepper = useStepper({ steps: stepValues, value, defaultValue, onValueChange, collapsible })
  const currentIndex = steps.findIndex((step) => {
    return step.value === stepper.value
  })
  const expandedStep = steps.find((step) => {
    return step.value === stepper.expanded
  })

  return (
    <div className={cn("w-full", className)}>
      <ol
        aria-label={label}
        className={cn(
          orientation === "horizontal" ? "flex w-full items-start" : "flex w-full flex-col",
        )}>
        {steps.map((step, index) => {
          const status = stepStatus(index, currentIndex)
          const isLast = index === steps.length - 1
          const isActive = status === "complete" || status === "current"
          const isExpanded = collapsible && stepper.expanded === step.value
          const Icon = step.icon
          const barClass = status === "complete" ? completeBar[tone] : "bg-line"

          return (
            <li
              key={step.value}
              className={cn(
                orientation === "horizontal" ? "flex flex-1 items-start gap-3" : "flex gap-3",
              )}>
              <div className={cn(orientation === "vertical" && "flex flex-col items-center")}>
                <span
                  aria-hidden="true"
                  className={cn(indicator({ active: isActive }), isActive && activeTone[tone])}>
                  {status === "complete" ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : variant === "icon" && Icon ? (
                    <Icon className="size-4" aria-hidden="true" />
                  ) : (
                    index + 1
                  )}
                </span>
                {orientation === "vertical" && !isLast && (
                  <span className={cn("my-2 w-px flex-1", barClass)} aria-hidden="true" />
                )}
              </div>
              <div className={cn("min-w-0", orientation === "horizontal" ? "" : "flex-1 pb-6")}>
                <button
                  type="button"
                  disabled={step.disabled}
                  aria-current={status === "current" ? "step" : undefined}
                  aria-expanded={collapsible && step.content ? isExpanded : undefined}
                  onClick={() => {
                    stepper.select(step.value)
                  }}
                  className="group block w-full text-left disabled:cursor-not-allowed disabled:opacity-60">
                  <span className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "text-sm font-medium",
                        status === "upcoming" ? "text-ink-muted" : "text-ink",
                      )}>
                      {step.title}
                    </span>
                    {collapsible && step.content && (
                      <ChevronDown
                        className={cn(
                          "size-3.5 text-ink-muted transition-transform",
                          isExpanded && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  {step.description && (
                    <span className="mt-0.5 block text-xs text-ink-muted">{step.description}</span>
                  )}
                </button>
                {orientation === "vertical" && collapsible && step.content && isExpanded && (
                  <div className="mt-3 rounded-lg border border-line bg-surface p-3 text-sm">
                    {step.content}
                  </div>
                )}
              </div>
              {orientation === "horizontal" && !isLast && (
                <span className={cn("mx-3 mt-4 h-px flex-1", barClass)} aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>
      {orientation === "horizontal" && collapsible && expandedStep && expandedStep.content && (
        <div className="mt-4 rounded-lg border border-line bg-surface p-3 text-sm">
          {expandedStep.content}
        </div>
      )}
    </div>
  )
}
