import * as React from "react"

import { ChartCard, ChartMetric } from "@/components/charts/chart-card"

export function StatTile({
  label,
  value,
  delta,
  tone = "neutral",
  icon: Icon,
  footer,
}: {
  label: string
  value: React.ReactNode
  delta?: string
  tone?: "neutral" | "positive" | "negative"
  icon?: React.ElementType
  footer: React.ReactNode
}) {
  return (
    <ChartCard footer={footer}>
      <ChartMetric size="stat" title={label} value={value} delta={delta} tone={tone} icon={Icon} />
    </ChartCard>
  )
}
