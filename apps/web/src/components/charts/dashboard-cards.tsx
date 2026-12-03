import * as React from "react"

import { CategoryBar } from "@/components/charts/category-bar"
import {
  ChartCard,
  ChartLegend,
  ChartMetric,
  type ChartCardVariant,
} from "@/components/charts/chart-card"
import { ProgressBar } from "@/components/charts/progress-bar"
import type { AvailableChartColorsKeys } from "@/lib/chart-utils"

export type KpiEntry = {
  title: string
  percentage: number
  current: number
  allowed: number
  unit?: string
}

export function ProgressBarCard({
  variant,
  title,
  value,
  valueDescription,
  ctaDescription,
  ctaText,
  data,
}: {
  variant?: ChartCardVariant
  title: string
  value: string
  valueDescription: string
  ctaDescription: string
  ctaText: string
  data: KpiEntry[]
}) {
  return (
    <ChartCard
      variant={variant}
      footer={
        <span>
          {ctaDescription} <span className="font-medium text-ink">{ctaText}</span>
        </span>
      }>
      <ChartMetric title={title} value={value} detail={valueDescription} />
      <ul role="list" className="mt-4 space-y-5">
        {data.map((item) => {
          return (
            <li key={item.title}>
              <p className="flex justify-between text-xs">
                <span className="font-medium text-ink">{item.title}</span>
                <span className="font-medium text-ink">
                  {item.current}
                  <span className="font-normal text-ink-muted">
                    /{item.allowed}
                    {item.unit}
                  </span>
                </span>
              </p>
              <ProgressBar value={item.percentage} className="mt-2" />
            </li>
          )
        })}
      </ul>
    </ChartCard>
  )
}

export type KpiEntryExtended = {
  title: string
  percentage: number
  value: string
  color: AvailableChartColorsKeys
}

export function CategoryBarCard({
  variant,
  title,
  value,
  valueDescription,
  subtitle,
  ctaDescription,
  ctaText,
  data,
}: {
  variant?: ChartCardVariant
  title: string
  value: string
  valueDescription: string
  subtitle: string
  ctaDescription: string
  ctaText: string
  data: KpiEntryExtended[]
}) {
  return (
    <ChartCard
      variant={variant}
      footer={
        <span>
          {ctaDescription} <span className="font-medium text-ink">{ctaText}</span>
        </span>
      }>
      <ChartMetric title={title} value={value} detail={valueDescription} />
      <div className="mt-4">
        <p className="text-xs font-medium text-ink">{subtitle}</p>
        <CategoryBar
          className="mt-2"
          segments={data.map((item) => {
            return { label: item.title, value: item.percentage, color: item.color }
          })}
        />
      </div>
      <ChartLegend
        className="mt-5"
        items={data.map((item) => {
          return { label: item.title, value: item.value, color: item.color }
        })}
      />
    </ChartCard>
  )
}
