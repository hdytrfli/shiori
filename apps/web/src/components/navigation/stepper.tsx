import { Check, ChevronDown } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { Avatar } from "@/components/foundations/avatar"
import { Collapsible } from "@/components/layout/collapsible"
import { useStepper } from "@/hooks/use-stepper"
import { cn } from "@/lib/format"

export type StepperOrientation = "horizontal" | "vertical"
export type StepperVariant = "number" | "icon" | "custom"
export type StepperTone = "accent" | "success" | "warning" | "neutral"

export type StepperStep = {
  value: string
  title: React.ReactNode
  avatar?: string
  meta?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ElementType
  indicator?: React.ReactNode
  content?: React.ReactNode
  disabled?: boolean
}

const indicator = tv({
  base: "flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium transition-colors",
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

const iconTone: Record<StepperTone, string> = {
  accent: "text-accent-surface",
  success: "text-emerald-500",
  warning: "text-amber-500",
  neutral: "text-ink",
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
  showRail = true,
  progress = true,
  readOnly = false,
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
  showRail?: boolean
  progress?: boolean
  readOnly?: boolean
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
  const currentStep = steps.find((step) => {
    return step.value === stepper.value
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
          const isActive = progress && (status === "complete" || status === "current")
          const isExpanded = collapsible && stepper.expanded === step.value
          const Icon = step.icon
          const customIndicator = variant === "custom" ? step.indicator : undefined
          const barClass = progress && status === "complete" ? completeBar[tone] : "bg-line"
          const header = (
            <React.Fragment>
              <span className="flex min-h-8 flex-wrap items-center gap-x-2 gap-y-0.5">
                {step.avatar && <Avatar name={step.avatar} />}
                <span
                  className={cn(
                    "text-sm font-medium",
                    progress && status === "upcoming" ? "text-ink-muted" : "text-ink",
                  )}>
                  {step.title}
                </span>
                {step.meta && <span className="shrink-0 text-xs text-ink-muted">{step.meta}</span>}
                {orientation === "vertical" && collapsible && step.content && (
                  <ChevronDown
                    className={cn(
                      "ml-auto size-3.5 shrink-0 self-center text-ink-muted transition-transform",
                      isExpanded && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                )}
              </span>
              {step.description && (
                <span className="mt-0.5 block text-xs text-ink-muted">{step.description}</span>
              )}
            </React.Fragment>
          )

          return (
            <li
              key={step.value}
              className={cn(
                orientation === "horizontal" ? "flex flex-1 items-start gap-2.5" : "flex gap-3",
              )}>
              <div className={cn(orientation === "vertical" && "flex flex-col items-center")}>
                <span className="flex h-8 shrink-0 items-center justify-center" aria-hidden="true">
                  {customIndicator ? (
                    <span className="flex size-6 items-center justify-center">
                      {customIndicator}
                    </span>
                  ) : variant === "icon" ? (
                    <span
                      className={cn(
                        "flex size-6 items-center justify-center p-1",
                        isActive ? iconTone[tone] : "text-ink-muted",
                      )}>
                      {status === "complete" ? (
                        <Check className="size-full" aria-hidden="true" />
                      ) : Icon ? (
                        <Icon className="size-full" aria-hidden="true" />
                      ) : (
                        index + 1
                      )}
                    </span>
                  ) : (
                    <span
                      className={cn(indicator({ active: isActive }), isActive && activeTone[tone])}>
                      {status === "complete" ? (
                        <Check className="size-3.5" aria-hidden="true" />
                      ) : (
                        index + 1
                      )}
                    </span>
                  )}
                </span>
                {orientation === "vertical" && showRail && !isLast && (
                  <span className={cn("my-2 w-px flex-1", barClass)} aria-hidden="true" />
                )}
              </div>
              <div className={cn("min-w-0", orientation === "horizontal" ? "" : "flex-1 pb-6")}>
                {readOnly ? (
                  <div className="block w-full text-left">{header}</div>
                ) : (
                  <button
                    type="button"
                    disabled={step.disabled}
                    aria-current={status === "current" ? "step" : undefined}
                    aria-expanded={collapsible && step.content ? isExpanded : undefined}
                    onClick={() => {
                      stepper.select(step.value)
                    }}
                    className="block w-full text-left disabled:cursor-not-allowed disabled:opacity-60">
                    {header}
                  </button>
                )}
                {orientation === "vertical" && step.content && (
                  <React.Fragment>
                    {collapsible ? (
                      <Collapsible open={isExpanded} contentClassName="pt-3">
                        {step.content}
                      </Collapsible>
                    ) : (
                      <div className="pt-2">{step.content}</div>
                    )}
                  </React.Fragment>
                )}
              </div>
              {orientation === "horizontal" && showRail && !isLast && (
                <span className={cn("mx-2.5 mt-4 h-px flex-1", barClass)} aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>
      {orientation === "horizontal" && collapsible && currentStep && currentStep.content && (
        <Collapsible open={stepper.expanded === currentStep.value} contentClassName="pt-4">
          {currentStep.content}
        </Collapsible>
      )}
    </div>
  )
}
