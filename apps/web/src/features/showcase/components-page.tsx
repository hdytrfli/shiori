import { ArrowUpRight, Bell, Copy, MoreHorizontal, Pencil, Plus, Trash2, X } from "lucide-react"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import * as React from "react"

import {
  ContributionTracker,
  ContributionTrackerLegend,
} from "@/components/charts/contribution-tracker"
import { LineChartSupport } from "@/components/charts/line-chart-support"
import { MediaChartCard } from "@/components/charts/media-chart-card"
import { ProgressBar } from "@/components/charts/progress-bar"
import { ProgressCircle } from "@/components/charts/progress-circle"
import { Sparkline } from "@/components/charts/sparkline"
import { Tracker } from "@/components/charts/tracker"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownSelect,
} from "@/components/dropdown"
import { ConfirmDialog } from "@/components/feedback/confirm-dialog"
import { PageLayout } from "@/components/layout/page-layout"
import { SectionLayout } from "@/components/layout/section-layout"
import { NavDrawer } from "@/components/navigation/nav-drawer"
import { ResponsiveTabs } from "@/components/navigation/responsive-tabs"
import {
  CommandBar,
  CommandBarBar,
  CommandBarCommand,
  CommandBarSeperator,
  CommandBarValue,
} from "@/components/tremor/command-bar"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/tremor/drawer"
import { HoverPopover } from "@/components/tremor/hover-popover"
import { TabNavigation, TabNavigationLink } from "@/components/tremor/tab-navigation"
import {
  Alert,
  Avatar,
  AvatarBadge,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  Checkbox,
  Field,
  Input,
  Rating,
  RatingInput,
  Slider,
  Switch,
  Text,
  Textarea,
} from "@/components/ui"
import { TablesTab } from "@/features/showcase/tables-tab"
import { useToast } from "@/hooks/use-toast"
import type { AvailableChartColorsKeys } from "@/lib/chart-utils"

const trend = [
  { date: "Mon", Available: 8, Borrowed: 3 },
  { date: "Tue", Available: 10, Borrowed: 4 },
  { date: "Wed", Available: 9, Borrowed: 6 },
  { date: "Thu", Available: 12, Borrowed: 5 },
  { date: "Fri", Available: 14, Borrowed: 7 },
  { date: "Sat", Available: 13, Borrowed: 6 },
  { date: "Sun", Available: 16, Borrowed: 8 },
]

const statusOptions = [
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "archived", label: "Archived" },
]

const visibilityOptions = [
  { value: "public", label: "Public" },
  { value: "restricted", label: "Restricted" },
]

const catalogTabs = [
  { id: "foundations", label: "Foundations" },
  { id: "controls", label: "Controls" },
  { id: "display", label: "Display" },
  { id: "charts", label: "Charts" },
  { id: "surfaces", label: "Surfaces" },
  { id: "overlays", label: "Overlays" },
  { id: "tables", label: "Tables" },
] as const

const catalogTabIds = catalogTabs.map((tab) => {
  return tab.id
})

function CatalogItem({
  name,
  excerpt,
  children,
}: {
  name: string
  excerpt: string
  children: React.ReactNode
}) {
  return (
    <div className="p-4">
      <div className="text-sm font-medium text-ink">{name}</div>
      <p className="mt-1 text-xs leading-5 text-ink-muted">{excerpt}</p>
      <div className="mt-4 min-w-0">{children}</div>
    </div>
  )
}

function CatalogGroup({ children }: { children: React.ReactNode }) {
  return <div className="space-y-3">{children}</div>
}

const chartTabItems = [
  { value: "Available", label: "Available" },
  { value: "Borrowed", label: "Borrowed" },
]

function TabbedChartCard() {
  const [category, setCategory] = React.useState("Available")
  const color: AvailableChartColorsKeys = category === "Available" ? "emerald" : "blue"
  const footer = category + " over the last 7 days"

  return (
    <Card className="overflow-hidden p-0">
      <div className="pt-3">
        <ResponsiveTabs
          items={chartTabItems}
          value={category}
          onChange={setCategory}
          label="Chart series"
        />
      </div>
      <CardBody className="border-0 px-4 py-4">
        <div className="text-sm font-medium text-ink">Catalog activity</div>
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
      </CardBody>
      <CardFooter className="border-0 border-t border-line bg-surface-muted px-4 py-2 text-xs text-ink-muted">
        {footer}
      </CardFooter>
    </Card>
  )
}

const legendChartColors: AvailableChartColorsKeys[] = ["emerald", "blue"]

function LegendChartCard() {
  return (
    <Card className="overflow-hidden p-0">
      <CardBody className="border-0 px-4 py-4">
        <div className="text-sm font-medium text-ink">Catalog activity</div>
        <LineChartSupport
          className="mt-4 h-32 text-xs"
          data={trend}
          index="date"
          categories={["Available", "Borrowed"]}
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
      <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-xs text-ink-muted">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-success" />
          Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-info" />
          Borrowed
        </span>
      </div>
      <CardFooter className="border-0 border-t border-line bg-surface-muted px-4 py-2 text-xs text-ink-muted">
        Last 7 days
      </CardFooter>
    </Card>
  )
}

const trackerData = Array.from({ length: 28 }, (_, index) => {
  const weekday = index % 7
  const weekend = weekday === 0 || weekday === 6
  const failed = index % 11 === 0
  const warning = !failed && weekday === 3
  const status = failed ? "Failed" : warning ? "Degraded" : "Operational"
  return {
    color: failed
      ? "bg-danger"
      : warning
        ? "bg-warning"
        : weekend
          ? "bg-ink-muted/30"
          : "bg-success",
    tooltip: "Day " + (index + 1) + " · " + status,
  }
})

const segmentData = [
  { title: "Available", percentage: 52, value: "52", color: "bg-success" },
  { title: "Borrowed", percentage: 24, value: "24", color: "bg-info" },
  { title: "Lost", percentage: 10, value: "10", color: "bg-danger" },
  { title: "Archived", percentage: 14, value: "14", color: "bg-ink-muted/40" },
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
    <Card className="overflow-hidden p-0">
      <CardBody className="border-0 px-4 py-4">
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
      <div className="border-t border-line px-4 py-2">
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
      <CardFooter className="border-0 border-t border-line bg-surface-muted px-4 py-2 text-xs text-ink-muted">
        128 books
      </CardFooter>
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
contributionStart.setDate(contributionStart.getDate() - (25 * 7 - 1))
const contributionRandom = seededRandom(20261117)
const contributionData = Array.from({ length: 25 * 7 }, (_, index) => {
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
    <Card className="overflow-hidden p-0">
      <CardBody className="border-0 px-4 py-4">
        <div className="text-sm font-medium text-ink">Service status</div>
        <Tracker data={trackerData} hoverEffect className="mt-4" />
      </CardBody>
      <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-xs text-ink-muted">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-success" />
          Operational
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-warning" />
          Degraded
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-danger" />
          Failed
        </span>
      </div>
      <CardFooter className="border-0 border-t border-line bg-surface-muted px-4 py-2 text-xs text-ink-muted">
        Last 28 days
      </CardFooter>
    </Card>
  )
}

function ContributionTrackerCard() {
  return (
    <Card className="overflow-hidden p-0">
      <CardBody className="border-0 px-4 py-4">
        <div className="text-sm font-medium text-ink">Reading activity</div>
        <ContributionTracker data={contributionData} className="mt-4" />
      </CardBody>
      <div className="flex items-center justify-end border-t border-line px-4 py-2">
        <ContributionTrackerLegend />
      </div>
      <CardFooter className="border-0 border-t border-line bg-surface-muted px-4 py-2 text-xs text-ink-muted">
        Last 25 weeks
      </CardFooter>
    </Card>
  )
}

export function ComponentsPage() {
  const toast = useToast()
  const [active, setActive] = useQueryState(
    "tab",
    parseAsStringLiteral(catalogTabIds).withDefault("foundations"),
  )
  const [checked, setChecked] = React.useState(true)
  const [rating, setRating] = React.useState(4)
  const [sliderValue, setSliderValue] = React.useState(68)
  const [status, setStatus] = React.useState("active")
  const [visibility, setVisibility] = React.useState("public")
  const [commandOpen, setCommandOpen] = React.useState(false)
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [navOpen, setNavOpen] = React.useState(false)
  const [radio, setRadio] = React.useState("available")

  return (
    <PageLayout
      maxWidth="narrow"
      eyebrow="Design system"
      title="The building blocks."
      description="Every primitive used across Shiori, grouped the same way as settings. Each item names the component and shows the variant it owns."
      tabs={
        <ResponsiveTabs
          items={catalogTabs.map((tab) => {
            return { value: tab.id, label: tab.label }
          })}
          value={active}
          onChange={(value) => {
            return void setActive(value as (typeof catalogTabs)[number]["id"])
          }}
          label="Component sections"
        />
      }>
      <div key={active}>
        <React.Fragment>
          {active === "foundations" && (
            <SectionLayout
              title="Typography"
              description="Use the Text component with one of these sizes instead of adding custom text classes. Sizes stay consistent across tables, menus, and cards.">
              <CatalogGroup>
                <CatalogItem
                  name="2XS · 10px"
                  excerpt="Toast descriptions and the smallest metadata.">
                  <Text size="xs">The catalog keeps every edition in sync.</Text>
                </CatalogItem>
                <CatalogItem
                  name="XS · 12px"
                  excerpt="Hints, pagination counts, and footer metadata.">
                  <Text size="xs">The catalog keeps every edition in sync.</Text>
                </CatalogItem>
                <CatalogItem
                  name="SM · 13px"
                  excerpt="Table cells, menu items, and compact body copy.">
                  <Text size="sm">The catalog keeps every edition in sync.</Text>
                </CatalogItem>
                <CatalogItem name="MD · 14px" excerpt="Default paragraphs and control text.">
                  <Text size="md">The catalog keeps every edition in sync.</Text>
                </CatalogItem>
                <CatalogItem name="LG · 16px" excerpt="Card titles and section headings.">
                  <Text size="lg" weight="semibold">
                    The catalog keeps every edition in sync.
                  </Text>
                </CatalogItem>
                <CatalogItem name="XL · 20px" excerpt="Large values and short feature statements.">
                  <Text size="xl" weight="semibold">
                    The catalog keeps every edition in sync.
                  </Text>
                </CatalogItem>
                <CatalogItem name="2XL · 24px" excerpt="Page titles and primary headings.">
                  <Text size="2xl" weight="semibold">
                    The catalog keeps every edition in sync.
                  </Text>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>
          )}

          {active === "foundations" && (
            <SectionLayout
              title="Avatars"
              description="Avatars stand in for people or accounts. Groups overlap members and condense extras into a count."
              divider={false}>
              <CatalogGroup>
                <CatalogItem
                  name="Avatar"
                  excerpt="Uses a photo when available, otherwise falls back to initials.">
                  <div className="flex items-center gap-3">
                    <Avatar name="Ada Lovelace" />
                    <Avatar name="Ada Lovelace" />
                  </div>
                </CatalogItem>
                <CatalogItem
                  name="Avatar with badge"
                  excerpt="Adds a presence indicator to any avatar.">
                  <div className="flex items-center gap-4">
                    <AvatarBadge status="online">
                      <Avatar name="Ada Lovelace" />
                    </AvatarBadge>
                    <AvatarBadge status="away">
                      <Avatar name="Grace Hopper" />
                    </AvatarBadge>
                    <AvatarBadge status="busy">
                      <Avatar name="Katherine Johnson" />
                    </AvatarBadge>
                    <AvatarBadge status="offline">
                      <Avatar name="Margaret Hamilton" />
                    </AvatarBadge>
                  </div>
                </CatalogItem>
                <CatalogItem
                  name="Avatar group"
                  excerpt="Overlapping members with a surface ring between each avatar.">
                  <AvatarGroup max={4}>
                    <Avatar name="Ada Lovelace" />
                    <Avatar name="Grace Hopper" />
                    <Avatar name="Katherine Johnson" />
                    <Avatar name="Margaret Hamilton" />
                  </AvatarGroup>
                </CatalogItem>
                <CatalogItem
                  name="Avatar with count"
                  excerpt="Extra members collapse to a count beside the group.">
                  <AvatarGroup max={3}>
                    <Avatar name="Ada Lovelace" />
                    <Avatar name="Grace Hopper" />
                    <Avatar name="Katherine Johnson" />
                    <Avatar name="Margaret Hamilton" />
                    <Avatar name="Radia Perlman" />
                  </AvatarGroup>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>
          )}

          {active === "controls" && (
            <SectionLayout
              title="Buttons"
              description="Actions carry weight. The variant should match how important the action is and how destructive it can be.">
              <CatalogGroup>
                <CatalogItem name="Primary" excerpt="The main action on a page or in a form.">
                  <Button>Primary action</Button>
                </CatalogItem>
                <CatalogItem name="Secondary" excerpt="A supporting action next to a primary one.">
                  <Button variant="secondary">Secondary action</Button>
                </CatalogItem>
                <CatalogItem name="Light" excerpt="A quiet action on muted or busy surfaces.">
                  <Button variant="light">Light action</Button>
                </CatalogItem>
                <CatalogItem name="Ghost" excerpt="An inline action with no visible surface.">
                  <Button variant="ghost">Ghost action</Button>
                </CatalogItem>
                <CatalogItem
                  name="Danger"
                  excerpt="A destructive action that asks for confirmation.">
                  <Button variant="danger">Delete record</Button>
                </CatalogItem>
                <CatalogItem
                  name="Sizes"
                  excerpt="Default and compact controls for dense toolbars.">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button>Default size</Button>
                    <Button size="sm">Small size</Button>
                  </div>
                </CatalogItem>
                <CatalogItem
                  name="Icon"
                  excerpt="A square control for icon-only actions. Width and height stay equal.">
                  <Button variant="secondary" size="icon" aria-label="More actions">
                    <MoreHorizontal className="size-4" />
                  </Button>
                </CatalogItem>
                <CatalogItem
                  name="Loading"
                  excerpt="Keeps a light surface and swaps the label for progress.">
                  <Button isLoading>Loading</Button>
                </CatalogItem>
                <CatalogItem
                  name="Link composition"
                  excerpt="Renders as an anchor when the action navigates.">
                  <Button asChild>
                    <a href="#components">
                      <Plus className="size-4" /> Open catalog
                    </a>
                  </Button>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>
          )}

          {active === "controls" && (
            <SectionLayout
              title="Inputs and selectors"
              description="Form controls share the same label, hint, ring, and disabled treatment.">
              <CatalogGroup>
                <CatalogItem
                  name="Text field"
                  excerpt="Single-line input with a label and an optional hint.">
                  <Field label="Book title" hint="Shown in the catalog and on the detail sheet.">
                    <Input placeholder="The Left Hand of Darkness" />
                  </Field>
                </CatalogItem>
                <CatalogItem
                  name="Required field"
                  excerpt="A red dot marks fields that must be completed.">
                  <Field
                    label="Book title"
                    hint="Required fields use a dot instead of an asterisk."
                    required>
                    <Input placeholder="The Left Hand of Darkness" required />
                  </Field>
                </CatalogItem>
                <CatalogItem
                  name="Disabled field"
                  excerpt="The value stays readable while editing is blocked.">
                  <Field label="ISBN">
                    <Input placeholder="978-0-441-47812-5" disabled />
                  </Field>
                </CatalogItem>
                <CatalogItem
                  name="Textarea"
                  excerpt="Multi-line input for notes and longer descriptions.">
                  <Field label="Notes" hint="Visible to administrators only.">
                    <Textarea placeholder="Add a note about this record…" />
                  </Field>
                </CatalogItem>
                <CatalogItem name="Select" excerpt="A compact picker for a fixed set of options.">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Status">
                      <DropdownSelect value={status} onChange={setStatus} options={statusOptions} />
                    </Field>
                    <Field label="Visibility">
                      <DropdownSelect
                        value={visibility}
                        onChange={setVisibility}
                        options={visibilityOptions}
                      />
                    </Field>
                  </div>
                </CatalogItem>
                <CatalogItem
                  name="Toggles"
                  excerpt="Switch for binary settings, checkbox for selections.">
                  <div className="flex flex-wrap items-center gap-6">
                    <label className="flex items-center gap-2 text-sm text-ink">
                      <Switch checked={checked} onChange={setChecked} />
                      Notifications
                    </label>
                    <label className="flex items-center gap-2 text-sm text-ink">
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(value) => {
                          return setChecked(value === true)
                        }}
                      />
                      Include archived
                    </label>
                  </div>
                </CatalogItem>
                <CatalogItem name="Slider" excerpt="Range input for a bounded numeric value.">
                  <div className="space-y-2">
                    <Slider
                      value={sliderValue}
                      onChange={setSliderValue}
                      aria-label="Demo slider"
                    />
                    <Text size="xs" tone="muted">
                      {sliderValue} / 100
                    </Text>
                  </div>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>
          )}

          {active === "display" && (
            <SectionLayout
              title="Badges"
              description="Badges label a state or a count. Solid badges carry a background; dot badges keep only the label and a status dot.">
              <CatalogGroup>
                <CatalogItem name="Solid" excerpt="Soft backgrounds for roles, counts, and states.">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="default">Default</Badge>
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
            </SectionLayout>
          )}

          {active === "controls" && (
            <SectionLayout
              title="Ratings"
              description="Use the display rating for read-only summaries and the input for forms."
              divider={false}>
              <CatalogGroup>
                <CatalogItem
                  name="Display"
                  excerpt="Filled stars for the current value and muted stars for the rest.">
                  <Rating value={4} />
                </CatalogItem>
                <CatalogItem
                  name="Input"
                  excerpt="Click a star to set the value; click the same star to clear it.">
                  <RatingInput value={rating} onChange={setRating} />
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>
          )}

          {active === "display" && (
            <SectionLayout
              title="Tabs"
              description="Tabs switch views inside a page and keep the active section obvious.">
              <CatalogGroup>
                <CatalogItem
                  name="Tab navigation"
                  excerpt="A bordered strip with an active underline and hover feedback.">
                  <TabNavigation aria-label="Component tabs">
                    <TabNavigationLink active>Overview</TabNavigationLink>
                    <TabNavigationLink>Activity</TabNavigationLink>
                    <TabNavigationLink>Settings</TabNavigationLink>
                  </TabNavigation>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>
          )}
        </React.Fragment>

        {active === "surfaces" && (
          <React.Fragment>
            <SectionLayout
              title="Cards"
              description="Cards are a last resort, not the default container. Prefer spacing, dividers, and headings for hierarchy; reserve a card for content that needs its own surface and closing footer.">
              <CatalogGroup>
                <CatalogItem
                  name="When to use"
                  excerpt="Build hierarchy with spacing before reaching for a card.">
                  <ul className="space-y-2 text-sm leading-6 text-ink-muted">
                    <li>Group related content with spacing and dividers first.</li>
                    <li>Use a card only when the block needs a distinct surface.</li>
                    <li>Every card closes with a footer.</li>
                  </ul>
                </CatalogItem>
                <CatalogItem
                  name="Card"
                  excerpt="The standard card surface. Every card closes with a footer.">
                  <Card className="overflow-hidden p-0">
                    <CardBody className="border-0 px-5 py-4">
                      <h3 className="font-medium text-ink">Catalog summary</h3>
                      <p className="mt-1 text-sm leading-6 text-ink-muted">
                        The body carries the main content and the footer keeps structure at the
                        edge.
                      </p>
                    </CardBody>
                    <CardFooter className="flex items-center justify-between border-0 border-t border-line bg-surface-muted px-5 py-2 text-xs text-ink-muted">
                      <span>Updated today</span>
                      <Button variant="ghost" size="sm">
                        Review
                      </Button>
                    </CardFooter>
                  </Card>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>

            <SectionLayout
              title="Alerts"
              description="Alerts stay in the content flow. Each tone keeps a semantic footer strip for the status label."
              divider={false}>
              <CatalogGroup>
                <CatalogItem name="Notice" excerpt="Neutral context or a non-blocking note.">
                  <Alert tone="neutral" title="Heads up">
                    A neutral message card with a footer.
                  </Alert>
                </CatalogItem>
                <CatalogItem name="Success" excerpt="Confirms that an action completed.">
                  <Alert tone="success" title="Saved">
                    The record was stored successfully.
                  </Alert>
                </CatalogItem>
                <CatalogItem
                  name="Warning"
                  excerpt="Signals a change that may affect other records.">
                  <Alert tone="warning" title="Check the collection">
                    This action may affect borrowed books.
                  </Alert>
                </CatalogItem>
                <CatalogItem name="Error" excerpt="Explains a failed request or blocked action.">
                  <Alert tone="error" title="Could not save">
                    The request could not be completed.
                  </Alert>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>
          </React.Fragment>
        )}

        {active === "overlays" && (
          <React.Fragment>
            <SectionLayout
              title="Dialogs, drawers, and toasts"
              description="Overlays interrupt, hold detail, or confirm. The scrim and surface are shared so they feel like one system.">
              <CatalogGroup>
                <CatalogItem
                  name="Complex dialog"
                  excerpt="For forms or multi-step content that needs more room.">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>Open dialog</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add a note</DialogTitle>
                        <DialogDescription>
                          Dialogs share the card surface and focus behavior.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <Button variant="secondary">Cancel</Button>
                        <Button>
                          <ArrowUpRight className="size-4" />
                          Save note
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CatalogItem>
                <CatalogItem
                  name="Confirmation dialog"
                  excerpt="A small, focused decision for destructive or irreversible actions.">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      return setConfirmOpen(true)
                    }}>
                    <Trash2 className="size-4" />
                    Delete record
                  </Button>
                  <ConfirmDialog
                    open={confirmOpen}
                    onOpenChange={setConfirmOpen}
                    description={
                      <React.Fragment>
                        <span className="block font-medium text-ink">Delete this record?</span>
                        <span className="mt-1 block">
                          This removes it from the catalog and cannot be undone.
                        </span>
                      </React.Fragment>
                    }
                    confirmLabel="Delete record"
                    tone="danger"
                    onConfirm={() => {
                      return toast({
                        title: "Record deleted",
                        description: "The demo record was removed from the catalog.",
                        tone: "success",
                      })
                    }}
                  />
                </CatalogItem>
                <CatalogItem
                  name="Sheet"
                  excerpt="A right-side drawer for detail editing without leaving the list.">
                  <Drawer>
                    <DrawerTrigger asChild>
                      <Button variant="secondary">Open sheet</Button>
                    </DrawerTrigger>
                    <DrawerContent>
                      <DrawerHeader>
                        <DrawerTitle>Book details</DrawerTitle>
                      </DrawerHeader>
                      <DrawerBody>
                        <p className="text-sm text-ink-muted">
                          Sheets are used for book and account detail edits.
                        </p>
                      </DrawerBody>
                      <DrawerFooter>
                        <DrawerClose asChild>
                          <Button variant="secondary">Close</Button>
                        </DrawerClose>
                      </DrawerFooter>
                    </DrawerContent>
                  </Drawer>
                </CatalogItem>
                <CatalogItem
                  name="Navigation drawer"
                  excerpt="A left-side, edge-to-edge drawer for primary navigation on small screens.">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      return setNavOpen(true)
                    }}>
                    Open navigation
                  </Button>
                  <NavDrawer open={navOpen} onOpenChange={setNavOpen}>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-ink">Navigation</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="size-8 p-0"
                          onClick={() => {
                            return setNavOpen(false)
                          }}
                          aria-label="Close navigation">
                          <X className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                      <nav className="space-y-1">
                        {["Overview", "Books", "Components"].map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              return setNavOpen(false)
                            }}
                            className="flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm font-medium text-ink-muted transition hover:bg-surface-muted hover:text-ink">
                            {item}
                          </button>
                        ))}
                      </nav>
                    </div>
                  </NavDrawer>
                </CatalogItem>
                <CatalogItem
                  name="Toast"
                  excerpt="Confirms completed work using the command bar surface.">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      return toast({
                        title: "Book added",
                        description: "The catalog has been refreshed.",
                        tone: "success",
                      })
                    }}>
                    Show toast
                  </Button>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>

            <SectionLayout
              title="Dropdowns"
              description="Menus keep actions close to the control that owns them.">
              <CatalogGroup>
                <CatalogItem
                  name="Action menu"
                  excerpt="Plain actions, labels, checkbox items, radio groups, separators, right-aligned icons, and a card footer.">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="secondary">Open menu</Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem icon={<Pencil className="size-4" />}>
                        Edit book
                      </DropdownMenuItem>
                      <DropdownMenuItem icon={<Copy className="size-4" />}>
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel>Options</DropdownMenuLabel>
                      <DropdownMenuCheckboxItem
                        checked
                        onCheckedChange={() => {
                          return undefined
                        }}
                        icon={<Bell className="size-4" />}>
                        Notify members
                      </DropdownMenuCheckboxItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuRadioGroup value={radio} onValueChange={setRadio}>
                        <DropdownMenuRadioItem
                          value="available"
                          iconType="none"
                          icon={<span className="size-1.5 rounded-full bg-success" />}>
                          Available
                        </DropdownMenuRadioItem>
                        <DropdownMenuRadioItem
                          value="borrowed"
                          iconType="none"
                          icon={<span className="size-1.5 rounded-full bg-info" />}>
                          Borrowed
                        </DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                      <DropdownMenuFooter>Actions apply to the selected row</DropdownMenuFooter>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>

            <SectionLayout
              title="Hover popovers"
              description="Hover cards preview a record without navigating away.">
              <CatalogGroup>
                <CatalogItem
                  name="Hover card"
                  excerpt="A full card with a body and footer, anchored to the trigger.">
                  <HoverPopover
                    id="component-popover"
                    content={
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-ink">The Left Hand of Darkness</p>
                        <p className="text-xs text-ink-muted">Ursula K. Le Guin · 1969</p>
                      </div>
                    }
                    footer={<span>Available in the catalog</span>}>
                    <Button variant="secondary">Hover me</Button>
                  </HoverPopover>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>

            <SectionLayout
              title="Command bar"
              description="Bulk actions appear in a compact bar with keyboard shortcuts."
              divider={false}>
              <CatalogGroup>
                <CatalogItem
                  name="Bulk commands"
                  excerpt="Shows the selected count and shortcut-driven actions.">
                  <div className="space-y-3">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        return setCommandOpen((current) => {
                          return !current
                        })
                      }}>
                      Toggle command bar
                    </Button>
                    <CommandBar open={commandOpen}>
                      <CommandBarBar>
                        <CommandBarValue>2 selected</CommandBarValue>
                        <CommandBarSeperator />
                        <CommandBarCommand
                          label="Delete"
                          action={() => {
                            return toast({
                              title: "Deleted",
                              description: "The demo record was removed.",
                              tone: "success",
                            })
                          }}
                          shortcut={{ shortcut: "d" }}
                        />
                        <CommandBarSeperator />
                        <CommandBarCommand
                          label="Reset"
                          action={() => {
                            return setCommandOpen(false)
                          }}
                          shortcut={{ shortcut: "Escape", label: "esc" }}
                        />
                      </CommandBarBar>
                    </CommandBar>
                  </div>
                </CatalogItem>
              </CatalogGroup>
            </SectionLayout>
          </React.Fragment>
        )}

        {active === "display" && (
          <SectionLayout
            title="Progress"
            description="Progress indicators use the same semantic tokens and stay theme-aware."
            divider={false}>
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
          </SectionLayout>
        )}

        {active === "charts" && (
          <SectionLayout
            title="Charts"
            description="Charts use semantic tokens, stay theme-aware, and keep their text at text-xs."
            divider={false}>
            <CatalogGroup>
              <CatalogItem
                name="Sparkline"
                excerpt="A trend line without axes for quick comparisons.">
                <Sparkline values={[4, 7, 5, 9, 8, 12, 10]} />
              </CatalogItem>
              <CatalogItem
                name="Chart card"
                excerpt="Title, value, and a line chart composed as one block.">
                <MediaChartCard
                  title="Catalog activity"
                  value="42"
                  previous="38"
                  footer={<span>Last 7 days</span>}
                  data={trend}
                  categories={["Available", "Borrowed"]}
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
            </CatalogGroup>
          </SectionLayout>
        )}

        {active === "tables" && <TablesTab />}
      </div>
    </PageLayout>
  )
}
