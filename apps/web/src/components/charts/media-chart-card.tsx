import * as React from "react"

import { ChartCard, ChartMetric } from "@/components/charts/chart-card"
import { LineChartSupport } from "@/components/charts/line-chart-support"
import type { AvailableChartColorsKeys } from "@/lib/chart-utils"

export function MediaChartCard({
  title,
  value,
  previous,
  footer,
  data,
  categories,
  colors = ["blue", "gray"] as AvailableChartColorsKeys[],
}: {
  title: string
  value: string
  previous?: string
  footer: React.ReactNode
  data: Array<Record<string, string | number>>
  categories: string[]
  colors?: AvailableChartColorsKeys[]
}) {
  return (
    <ChartCard footer={footer}>
      <ChartMetric
        title={title}
        value={value}
        trailing={previous ? "from " + previous : undefined}
      />
      <LineChartSupport
        className="mt-6 h-32 text-sm"
        data={data}
        index="date"
        colors={colors}
        startEndOnly
        valueFormatter={(number: number) => {
          return Intl.NumberFormat("us").format(number)
        }}
        showYAxis={false}
        showLegend={false}
        categories={categories}
        showTooltip={false}
      />
    </ChartCard>
  )
}
