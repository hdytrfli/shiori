import * as React from "react"

import { LineChartSupport } from "@/components/charts/line-chart-support"
import { Card, CardBody, CardFooter } from "@/components/tremor/card"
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
    <Card className="overflow-hidden p-0">
      <CardBody className="border-0 px-5 py-4">
        <div className="text-sm font-medium text-ink">{title}</div>
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <span className="text-xs font-medium text-ink">{value}</span>
          {previous && <span className="text-xs text-ink-muted">from {previous}</span>}
        </div>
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
      </CardBody>
      <CardFooter className="border-0 border-t border-line bg-surface-muted px-5 py-2 text-xs text-ink-muted">
        {footer}
      </CardFooter>
    </Card>
  )
}
