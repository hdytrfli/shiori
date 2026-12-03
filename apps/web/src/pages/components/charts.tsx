import { BookOpen, Tag } from "lucide-react"
import * as React from "react"

import { CategoryBar } from "@/components/charts/category-bar"
import { ChartCard, ChartMetric } from "@/components/charts/chart-card"
import { CategoryBarCard, ProgressBarCard } from "@/components/charts/dashboard-cards"
import { LineChartSupport } from "@/components/charts/line-chart-support"
import { MediaChartCard } from "@/components/charts/media-chart-card"
import { Sparkline } from "@/components/charts/sparkline"
import { StatTile } from "@/components/charts/stat-tile"
import { ContentLayout } from "@/components/layout/content-layout"
import { ResponsiveTabs } from "@/components/navigation/responsive-tabs"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { Section } from "@/components/surfaces/section"
import type { AvailableChartColorsKeys } from "@/lib/chart-utils"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const trend = [
  { date: "Mon", Created: 8, Updated: 3 },
  { date: "Tue", Created: 10, Updated: 4 },
  { date: "Wed", Created: 9, Updated: 6 },
  { date: "Thu", Created: 12, Updated: 5 },
  { date: "Fri", Created: 14, Updated: 7 },
  { date: "Sat", Created: 13, Updated: 6 },
  { date: "Sun", Created: 16, Updated: 8 },
]

const chartTabItems = [
  { value: "Created", label: "Created" },
  { value: "Updated", label: "Updated" },
]

function TabbedChartCard() {
  const [category, setCategory] = React.useState("Created")
  const color: AvailableChartColorsKeys = category === "Created" ? "emerald" : "blue"
  const footer = category + " over the last 7 days"

  return (
    <Card>
      <CardBody className="p-0">
        <ResponsiveTabs
          items={chartTabItems}
          value={category}
          onChange={setCategory}
          label="Chart series"
        />
        <div className="p-4">
          <div className="text-sm font-medium text-ink">Activity</div>
          <LineChartSupport
            className="mt-4 h-32 text-xs"
            data={trend}
            index="date"
            categories={[category]}
            colors={[color]}
            startEndOnly
            showYAxis={false}
            showLegend={false}
            showTooltip={false}
            valueFormatter={(value: number) => {
              return Intl.NumberFormat("us").format(value)
            }}
          />
        </div>
      </CardBody>
      <CardFooter className="text-xs text-ink-muted">{footer}</CardFooter>
    </Card>
  )
}

const legendChartColors: AvailableChartColorsKeys[] = ["emerald", "blue"]

function LegendChartCard() {
  return (
    <Card>
      <CardBody>
        <div className="text-sm font-medium text-ink">Activity</div>
        <LineChartSupport
          className="mt-4 h-32 text-xs"
          data={trend}
          index="date"
          categories={["Created", "Updated"]}
          colors={legendChartColors}
          startEndOnly
          showYAxis={false}
          showLegend={false}
          showTooltip={false}
          valueFormatter={(value: number) => {
            return Intl.NumberFormat("us").format(value)
          }}
        />
      </CardBody>
      <div className="flex items-center gap-4 border-x border-t border-line bg-surface px-4 py-2 text-xs text-ink-muted">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-emerald-500" />
          Created
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-sky-500" />
          Updated
        </span>
      </div>
      <CardFooter className="text-xs text-ink-muted">Last 7 days</CardFooter>
    </Card>
  )
}

export function ChartsPage() {
  return (
    <ContentLayout>
      <Section
        title="Charts"
        description="Charts use semantic tokens, stay theme-aware, and keep their text at text-xs.">
        <CatalogGroup>
          <CatalogItem name="Sparkline" excerpt="A trend line without axes for quick comparisons.">
            <Sparkline values={[4, 7, 5, 9, 8, 12, 10]} />
          </CatalogItem>
          <CatalogItem
            name="Category bar"
            excerpt="A stacked split; each segment takes a color from the shared chart palette.">
            <CategoryBar
              segments={[
                { label: "Completed", value: 52, color: "emerald" },
                { label: "In progress", value: 24, color: "blue" },
                { label: "Blocked", value: 10, color: "red" },
                { label: "Archived", value: 14, color: "lightGray" },
              ]}
            />
          </CatalogItem>
          <CatalogItem
            name="Chart card"
            excerpt="Title, value, and a line chart composed as one block.">
            <MediaChartCard
              title="Activity"
              value="42"
              previous="38"
              footer={<span>Last 7 days</span>}
              data={trend}
              categories={["Created", "Updated"]}
            />
          </CatalogItem>
          <CatalogItem
            name="Chart with tabs"
            excerpt="Switch between series with tabs on top of the chart inside the card.">
            <TabbedChartCard />
          </CatalogItem>
          <CatalogItem
            name="Chart with legend"
            excerpt="Legends sit in their own row above the footer, divided from the chart by a border.">
            <LegendChartCard />
          </CatalogItem>
          <CatalogItem
            name="Progress card"
            excerpt="A metric with labeled progress rows and a footer note.">
            <ProgressBarCard
              title="Record health"
              value="128"
              valueDescription="records"
              ctaDescription="Open the catalog to review the details."
              ctaText="View records."
              data={[
                { title: "Available", percentage: 62, current: 79, allowed: 128 },
                { title: "Borrowed", percentage: 25, current: 32, allowed: 128 },
                { title: "Lost", percentage: 13, current: 17, allowed: 128 },
              ]}
            />
          </CatalogItem>
          <CatalogItem
            name="Plain chart"
            excerpt="The same composition without card chrome, for use inside an existing section.">
            <ChartCard variant="plain" footer="Last 7 days">
              <ChartMetric title="Activity" value="42" />
              <div className="mt-4">
                <Sparkline values={[4, 7, 5, 9, 8, 12, 10]} />
              </div>
            </ChartCard>
          </CatalogItem>
          <CatalogItem
            name="Category card"
            excerpt="A metric with a category split, a legend, and a footer note.">
            <CategoryBarCard
              title="Status split"
              value="128"
              valueDescription="records"
              subtitle="Where the collection stands"
              ctaDescription="Open the catalog to review the details."
              ctaText="View records."
              data={[
                { title: "Available", percentage: 62, value: "79", color: "emerald" },
                { title: "Borrowed", percentage: 25, value: "32", color: "blue" },
                { title: "Lost", percentage: 13, value: "17", color: "red" },
              ]}
            />
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Stats"
        description="Compact metric tiles for dashboards. Each one closes with its context in the footer.">
        <CatalogGroup>
          <CatalogItem
            name="Stat tile"
            excerpt="A value, an optional delta, and a footer for the time range or hint.">
            <div className="grid w-full gap-4 sm:grid-cols-2">
              <StatTile
                label="Records"
                value="128"
                delta="+12"
                tone="positive"
                icon={BookOpen}
                footer="Added in the last 30 days"
              />
              <StatTile
                label="Needs review"
                value="3"
                delta="+2"
                tone="negative"
                icon={Tag}
                footer="Needs attention this week"
              />
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
