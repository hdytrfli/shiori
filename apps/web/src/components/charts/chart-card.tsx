import * as React from "react"
import { tv } from "tailwind-variants"

import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { getColorClassName, type AvailableChartColorsKeys } from "@/lib/chart-utils"
import { cn } from "@/lib/format"

const metric = tv({
  slots: {
    root: "flex flex-col gap-2",
    header: "flex items-center justify-between gap-3",
    title: "text-sm font-medium text-ink",
    icon: "size-4 text-ink-muted",
    valueRow: "flex items-baseline gap-2",
    value: "text-xs font-semibold text-ink",
    detail: "text-xs text-ink-muted",
    trailing: "ml-auto text-xs text-ink-muted",
    delta: "text-xs font-medium",
  },
  variants: {
    size: {
      metric: {},
      stat: {
        title: "text-xs font-medium text-ink-muted",
        value: "text-2xl font-semibold text-ink",
      },
    },
    tone: {
      neutral: { delta: "text-ink-muted" },
      positive: { delta: "text-emerald-500" },
      negative: { delta: "text-rose-600" },
    },
  },
  defaultVariants: {
    size: "metric",
    tone: "neutral",
  },
})

export function ChartMetric({
  title,
  value,
  detail,
  trailing,
  delta,
  tone,
  size,
  icon: Icon,
  className,
}: {
  title: React.ReactNode
  value: React.ReactNode
  detail?: React.ReactNode
  trailing?: React.ReactNode
  delta?: string
  tone?: "neutral" | "positive" | "negative"
  size?: "metric" | "stat"
  icon?: React.ElementType
  className?: string
}) {
  const styles = metric({ size, tone })

  return (
    <div className={styles.root({ class: className })}>
      <div className={styles.header()}>
        <span className={styles.title()}>{title}</span>
        {Icon && <Icon className={styles.icon()} aria-hidden="true" />}
      </div>
      <div className={styles.valueRow()}>
        <span className={styles.value()}>{value}</span>
        {delta && <span className={styles.delta()}>{delta}</span>}
        {detail && <span className={styles.detail()}>{detail}</span>}
        {trailing && <span className={styles.trailing()}>{trailing}</span>}
      </div>
    </div>
  )
}

export type ChartCardVariant = "card" | "plain"

export function ChartCard({
  variant = "card",
  footer,
  className,
  children,
}: {
  variant?: ChartCardVariant
  footer: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  if (variant === "plain") {
    return (
      <div className={cn("flex flex-col justify-between", className)}>
        <div>{children}</div>
        <p className="mt-6 text-xs text-ink-muted">{footer}</p>
      </div>
    )
  }

  return (
    <Card className={className}>
      <CardBody>{children}</CardBody>
      <CardFooter className="text-xs text-ink-muted">{footer}</CardFooter>
    </Card>
  )
}

export interface ChartLegendItem {
  label: string
  value?: React.ReactNode
  color?: AvailableChartColorsKeys
}

export function ChartLegend({
  items,
  className,
}: {
  items: ChartLegendItem[]
  className?: string
}) {
  return (
    <ul role="list" className={cn("space-y-2", className)}>
      {items.map((item) => {
        return (
          <li key={item.label} className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-2">
              {item.color && (
                <span
                  className={cn("size-2.5 rounded-sm", getColorClassName(item.color, "bg"))}
                  aria-hidden="true"
                />
              )}
              <span className="text-ink">{item.label}</span>
            </span>
            {item.value !== undefined && (
              <span className="text-ink-muted tabular-nums">{item.value}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
