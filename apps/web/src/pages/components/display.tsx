import * as React from "react"

import {
  ContributionTracker,
  ContributionTrackerLegend,
} from "@/components/charts/contribution-tracker"
import { ProgressBar } from "@/components/charts/progress-bar"
import { ProgressCircle } from "@/components/charts/progress-circle"
import { Tracker } from "@/components/charts/tracker"
import { Badge } from "@/components/display/badge"
import { Skeleton } from "@/components/display/skeleton"
import { ContentLayout } from "@/components/layout/content-layout"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { Section } from "@/components/surfaces/section"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const trackerData = Array.from({ length: 30 }, (_, index) => {
  const weekday = index % 7
  const weekend = weekday === 0 || weekday === 6
  const failed = index % 11 === 0
  const warning = !failed && weekday === 3
  const status = failed ? "Failed" : warning ? "Degraded" : "Operational"
  return {
    color: failed
      ? "bg-rose-600"
      : warning
        ? "bg-amber-500"
        : weekend
          ? "bg-subtle"
          : "bg-emerald-500",
    tooltip: "Day " + (index + 1) + " · " + status,
  }
})

const segmentData = [
  { title: "Completed", percentage: 52, value: "52", color: "bg-emerald-500" },
  { title: "In progress", percentage: 24, value: "24", color: "bg-sky-500" },
  { title: "Blocked", percentage: 10, value: "10", color: "bg-rose-600" },
  { title: "Archived", percentage: 14, value: "14", color: "bg-subtle" },
]

function SegmentedMeter() {
  return (
    <div>
      <div className="flex items-center gap-0.5">
        {segmentData.map((item) => (
          <div
            key={item.title}
            className={item.color + " h-2 rounded-full"}
            style={{ width: item.percentage + "%" }}
          />
        ))}
      </div>
      <ul className="mt-5 space-y-2">
        {segmentData.map((item) => (
          <li key={item.title} className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-2">
              <span className={item.color + " size-2.5 rounded-sm"} aria-hidden="true" />
              <span className="text-ink">{item.title}</span>
            </span>
            <span className="text-ink-muted tabular-nums">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SegmentedMeterCard() {
  return (
    <Card>
      <CardBody>
        <div className="text-sm font-medium text-ink">Status split</div>
        <div className="mt-2 flex items-center gap-0.5">
          {segmentData.map((item) => (
            <div
              key={item.title}
              className={item.color + " h-2 rounded-full"}
              style={{ width: item.percentage + "%" }}
            />
          ))}
        </div>
      </CardBody>
      <div className="border-x border-t border-line bg-surface px-4 py-2">
        <ul className="space-y-2">
          {segmentData.map((item) => (
            <li key={item.title} className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-2">
                <span className={item.color + " size-2.5 rounded-sm"} aria-hidden="true" />
                <span className="text-ink">{item.title}</span>
              </span>
              <span className="text-ink-muted tabular-nums">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
      <CardFooter className="text-xs text-ink-muted">128 records</CardFooter>
    </Card>
  )
}

function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
}

const contributionToday = new Date()
const contributionEnd = new Date(contributionToday)
contributionEnd.setDate(contributionEnd.getDate() + (6 - contributionEnd.getDay()))
const contributionStart = new Date(contributionEnd)
contributionStart.setDate(contributionStart.getDate() - (28 * 7 - 1))
const contributionRandom = seededRandom(20261117)
const contributionData = Array.from({ length: 28 * 7 }, (_, index) => {
  const date = new Date(contributionStart)
  date.setDate(contributionStart.getDate() + index)
  const label = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
  if (date > contributionToday) {
    return { count: 0, tooltip: label + " · No activity" }
  }
  const weekday = date.getDay()
  const weekend = weekday === 0 || weekday === 6
  const roll = contributionRandom()
  const count = weekend
    ? roll < 0.72
      ? 0
      : 1 + Math.floor(contributionRandom() * 2)
    : roll < 0.08
      ? 0
      : 1 + Math.floor(contributionRandom() * 7)
  return {
    count,
    tooltip: label + " · " + count + (count === 1 ? " contribution" : " contributions"),
  }
})

function TrackerCard() {
  return (
    <Card>
      <CardBody>
        <div className="text-sm font-medium text-ink">Service status</div>
        <Tracker data={trackerData} hoverEffect className="mt-4" />
      </CardBody>
      <div className="flex items-center gap-4 border-x border-t border-line bg-surface px-4 py-2 text-xs text-ink-muted">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-emerald-500" />
          Operational
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-amber-500" />
          Degraded
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-rose-600" />
          Failed
        </span>
      </div>
      <CardFooter className="text-xs text-ink-muted">Last 28 days</CardFooter>
    </Card>
  )
}

function ContributionTrackerCard() {
  return (
    <Card>
      <CardBody>
        <div className="text-sm font-medium text-ink">Activity</div>
        <ContributionTracker data={contributionData} className="mt-4" />
      </CardBody>
      <div className="flex items-center justify-end border-x border-t border-line bg-surface px-4 py-2">
        <ContributionTrackerLegend />
      </div>
      <CardFooter className="text-xs text-ink-muted">Last 28 weeks</CardFooter>
    </Card>
  )
}

export function DisplayPage() {
  return (
    <ContentLayout>
      <Section
        title="Badges"
        description="Badges label a state or a count. Solid badges carry a background; dot badges keep only the label and a status dot.">
        <CatalogGroup>
          <CatalogItem name="Solid" excerpt="Soft backgrounds for roles, counts, and states.">
            <div className="flex flex-wrap gap-2">
              <Badge variant="neutral">Neutral</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Dot"
            excerpt="No background. The colored dot and text carry the meaning.">
            <div className="flex flex-wrap gap-4">
              <Badge variant="success" type="dot">
                Active
              </Badge>
              <Badge variant="warning" type="dot">
                Pending
              </Badge>
              <Badge variant="error" type="dot">
                Failed
              </Badge>
              <Badge variant="neutral" type="dot">
                Idle
              </Badge>
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section title="Loading" description="Skeletons hold the layout while content loads.">
        <CatalogGroup>
          <CatalogItem
            name="Skeleton"
            excerpt="Muted blocks that keep the page from jumping while content loads.">
            <div className="w-full max-w-sm space-y-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Progress"
        description="Progress indicators use the same semantic tokens and stay theme-aware.">
        <CatalogGroup>
          <CatalogItem name="Progress bar" excerpt="Linear progress for a single known value.">
            <ProgressBar value={68} />
          </CatalogItem>
          <CatalogItem
            name="Progress circle"
            excerpt="A compact radial indicator for small spaces.">
            <ProgressCircle value={68} />
          </CatalogItem>
          <CatalogItem
            name="Segmented meter"
            excerpt="A part-to-whole meter with a matching legend.">
            <SegmentedMeter />
          </CatalogItem>
          <CatalogItem
            name="Segmented meter card"
            excerpt="The meter inside a card, with legends in their own row above the footer.">
            <SegmentedMeterCard />
          </CatalogItem>
          <CatalogItem
            name="Tracker"
            excerpt="A compact status history. Hover a block for its detail.">
            <Tracker data={trackerData} hoverEffect />
          </CatalogItem>
          <CatalogItem
            name="Tracker card"
            excerpt="The tracker inside a card, with a status legend above the footer.">
            <TrackerCard />
          </CatalogItem>
          <CatalogItem
            name="Contribution tracker"
            excerpt="A GitHub-style activity grid with seven rows for the days of the week.">
            <ContributionTrackerCard />
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
