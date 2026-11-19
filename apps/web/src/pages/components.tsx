import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Bolt,
  Check,
  ChevronLeft,
  ChevronRight,
  FileQuestion,
  Inbox,
  Info,
  Link2,
  OctagonAlert,
  ShieldX,
  TriangleAlert,
  BookOpen,
  Copy,
  MoreHorizontal,
  Pencil,
  Plus,
  Tag,
  Trash2,
  Users,
  X,
} from "lucide-react"
import { parseAsStringLiteral, useQueryState } from "nuqs"
import * as React from "react"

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
  EmptyState,
  ErrorState,
  Field,
  GroupWrapper,
  Heading,
  IconTile,
  InfoList,
  InfoListItem,
  Input,
  OptionCard,
  RadioGroup,
  Rating,
  RatingInput,
  Skeleton,
  Slider,
  StatTile,
  StateMessage,
  Switch,
  Text,
  Textarea,
  TextLink,
} from "@/components"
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
import { Combobox, MultiCombobox } from "@/components/forms/combobox"
import { DropdownSelect } from "@/components/forms/dropdown-select"
import { MultiSelect } from "@/components/forms/multi-select"
import { ContentLayout } from "@/components/layout/content-layout"
import { PageLayout } from "@/components/layout/page-layout"
import { NavDrawer } from "@/components/navigation/nav-drawer"
import { PillTabs } from "@/components/navigation/pill-tabs"
import { ResponsiveTabs } from "@/components/navigation/responsive-tabs"
import { TabNavigation, TabNavigationLink } from "@/components/navigation/tab-navigation"
import { TreeMenu, TreeMenuItem } from "@/components/navigation/tree-menu"
import {
  CommandBar,
  CommandBarBar,
  CommandBarCommand,
  CommandBarSeperator,
  CommandBarValue,
} from "@/components/overlays/command-bar"
import { ConfirmDialog } from "@/components/overlays/confirm-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/overlays/dialog"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/overlays/drawer"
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
} from "@/components/overlays/dropdown"
import { HoverPopover } from "@/components/overlays/hover-popover"
import { Section } from "@/components/surfaces/section"
import { DataTableFilter } from "@/components/tables/data-table-filter"
import { TablesTab } from "@/features/showcase/tables-tab"
import { ValidatedFormExample } from "@/features/showcase/validated-form"
import { useToast } from "@/hooks/use-toast"
import type { AvailableChartColorsKeys } from "@/lib/chart-utils"

const trend = [
  { date: "Mon", Created: 8, Updated: 3 },
  { date: "Tue", Created: 10, Updated: 4 },
  { date: "Wed", Created: 9, Updated: 6 },
  { date: "Thu", Created: 12, Updated: 5 },
  { date: "Fri", Created: 14, Updated: 7 },
  { date: "Sat", Created: 13, Updated: 6 },
  { date: "Sun", Created: 16, Updated: 8 },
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

const iconSelectOptions = [
  { value: "documents", label: "Documents", icon: <BookOpen className="size-4" /> },
  { value: "people", label: "People", icon: <Users className="size-4" /> },
  { value: "settings", label: "Settings", icon: <Bolt className="size-4" /> },
]

const dotSelectOptions = [
  {
    value: "active",
    label: "Active",
    icon: <span className="size-1.5 rounded-full bg-emerald-500" />,
  },
  {
    value: "pending",
    label: "Pending",
    icon: <span className="size-1.5 rounded-full bg-sky-500" />,
  },
  {
    value: "failed",
    label: "Failed",
    icon: <span className="size-1.5 rounded-full bg-rose-600" />,
  },
  {
    value: "archived",
    label: "Archived",
    icon: <span className="size-1.5 rounded-full bg-subtle" />,
  },
]

const recordSelectOptions = [
  { value: "northwind", label: "Northwind", group: "Clients" },
  { value: "contoso", label: "Contoso", group: "Clients" },
  { value: "fabrikam", label: "Fabrikam", group: "Partners" },
  { value: "initech", label: "Initech", group: "Partners" },
  { value: "umbrella", label: "Umbrella", group: "Internal" },
  { value: "acme", label: "Acme", group: "Internal" },
]

const groupedSelectOptions = [
  { value: "active", label: "Active", group: "Status" },
  { value: "pending", label: "Pending", group: "Status" },
  { value: "archived", label: "Archived", group: "Status" },
  { value: "admin", label: "Administrator", group: "Role" },
  { value: "member", label: "Member", group: "Role" },
]

const catalogTabs = [
  { id: "foundations", label: "Foundations" },
  { id: "controls", label: "Controls" },
  { id: "forms", label: "Forms" },
  { id: "display", label: "Display" },
  { id: "navigation", label: "Navigation" },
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

const iconTabItems = [
  { value: "documents", label: "Documents", icon: <BookOpen className="size-4" /> },
  { value: "people", label: "People", icon: <Users className="size-4" /> },
  { value: "settings", label: "Settings", icon: <Bolt className="size-4" /> },
]

const overflowTabItems = [
  { value: "overview", label: "Overview" },
  { value: "activity", label: "Activity" },
  { value: "people", label: "People" },
  { value: "reports", label: "Reports" },
  { value: "settings", label: "Settings" },
  { value: "logs", label: "Logs" },
]

const cardTabItems = [
  { value: "overview", label: "Overview" },
  { value: "activity", label: "Activity" },
  { value: "settings", label: "Settings" },
]

function TabsCard() {
  const [tab, setTab] = React.useState("overview")
  const current = cardTabItems.find((item) => item.value === tab)

  return (
    <Card>
      <CardBody className="p-0">
        <ResponsiveTabs items={cardTabItems} value={tab} onChange={setTab} label="Card tabs" />
        <div className="p-4">
          <div className="text-sm font-medium text-ink">{current?.label}</div>
          <p className="mt-1 text-xs text-ink-muted">Content switches when the tab changes.</p>
        </div>
      </CardBody>
      <CardFooter className="text-xs text-ink-muted">Card footer</CardFooter>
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
  const [radio, setRadio] = React.useState("active")
  const [pillTab, setPillTab] = React.useState("overview")
  const [pillIconTab, setPillIconTab] = React.useState("documents")
  const [pillOverflowTab, setPillOverflowTab] = React.useState("overview")
  const [iconTab, setIconTab] = React.useState("documents")
  const [overflowTab, setOverflowTab] = React.useState("overview")
  const [iconSelect, setIconSelect] = React.useState("documents")
  const [dotSelect, setDotSelect] = React.useState("active")
  const [groupSelect, setGroupSelect] = React.useState("active")
  const [filterValues, setFilterValues] = React.useState<string[]>(["active"])
  const [includeArchived, setIncludeArchived] = React.useState(true)
  const [includeLost, setIncludeLost] = React.useState(false)
  const [notifications, setNotifications] = React.useState(false)
  const [visibilityDemo, setVisibilityDemo] = React.useState("public")
  const [multiValues, setMultiValues] = React.useState<string[]>(["active", "pending"])
  const [comboboxValue, setComboboxValue] = React.useState("northwind")
  const [multiCombobox, setMultiCombobox] = React.useState<string[]>(["northwind", "acme"])
  const [searchField, setSearchField] = React.useState("")

  return (
    <PageLayout
      eyebrow="Design system"
      title="The building blocks."
      description="Every primitive in the system, grouped like settings. Each item names the component and shows the variant it owns."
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
        <ContentLayout>
          <React.Fragment>
            {active === "foundations" && (
              <Section
                title="Typography"
                description="Use the Text component with one of these sizes instead of adding custom text classes. Sizes stay consistent across tables, menus, and cards.">
                <CatalogGroup>
                  <CatalogItem
                    name="XS · 12px"
                    excerpt="Hints, pagination counts, and footer metadata.">
                    <Text size="xs">The quick brown fox jumps over the lazy dog.</Text>
                  </CatalogItem>
                  <CatalogItem
                    name="SM · 13px"
                    excerpt="Table cells, menu items, and compact body copy.">
                    <Text size="sm">The quick brown fox jumps over the lazy dog.</Text>
                  </CatalogItem>
                  <CatalogItem name="MD · 14px" excerpt="Default paragraphs and control text.">
                    <Text size="md">The quick brown fox jumps over the lazy dog.</Text>
                  </CatalogItem>
                  <CatalogItem name="LG · 16px" excerpt="Card titles and section headings.">
                    <Text size="lg" weight="semibold">
                      The quick brown fox jumps over the lazy dog.
                    </Text>
                  </CatalogItem>
                  <CatalogItem
                    name="XL · 20px"
                    excerpt="Large values and short feature statements.">
                    <Text size="xl" weight="semibold">
                      The quick brown fox jumps over the lazy dog.
                    </Text>
                  </CatalogItem>
                  <CatalogItem name="2XL · 24px" excerpt="Page titles and primary headings.">
                    <Text size="2xl" weight="semibold">
                      The quick brown fox jumps over the lazy dog.
                    </Text>
                  </CatalogItem>
                  <CatalogItem
                    name="Link"
                    excerpt="Medium weight with a trailing arrow, no underline.">
                    <Text size="sm">
                      Read the <TextLink href="#">style guide</TextLink> before making changes.
                    </Text>
                  </CatalogItem>
                  <CatalogItem
                    name="Inline code"
                    excerpt="Short values sit in a muted chip. Multiline blocks use a card instead.">
                    <Text size="sm">
                      Run{" "}
                      <code className="rounded-md bg-surface-muted px-1 py-0.5 font-mono text-xs text-ink">
                        pnpm dev
                      </code>{" "}
                      to start the workspace.
                    </Text>
                  </CatalogItem>
                </CatalogGroup>
              </Section>
            )}

            {active === "foundations" && (
              <Section
                title="Avatars"
                description="Avatars stand in for people or accounts. Groups overlap avatars and condense extras into a count.">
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
                    excerpt="Overlapping avatars with a surface ring between each.">
                    <AvatarGroup max={4}>
                      <Avatar name="Ada Lovelace" />
                      <Avatar name="Grace Hopper" />
                      <Avatar name="Katherine Johnson" />
                      <Avatar name="Margaret Hamilton" />
                    </AvatarGroup>
                  </CatalogItem>
                  <CatalogItem
                    name="Avatar with count"
                    excerpt="Extra avatars collapse to a count beside the group.">
                    <AvatarGroup max={3}>
                      <Avatar name="Ada Lovelace" />
                      <Avatar name="Grace Hopper" />
                      <Avatar name="Katherine Johnson" />
                      <Avatar name="Margaret Hamilton" />
                      <Avatar name="Radia Perlman" />
                    </AvatarGroup>
                  </CatalogItem>
                  <CatalogItem
                    name="Icon tile"
                    excerpt="Gives a single icon the same round footprint as an avatar.">
                    <div className="flex items-center gap-3">
                      <IconTile icon={Link2} />
                      <IconTile icon={Users} />
                      <IconTile icon={Bolt} />
                    </div>
                  </CatalogItem>
                </CatalogGroup>
              </Section>
            )}

            {active === "foundations" && (
              <Section
                title="Headings"
                description="One component for page, section, and sub headings, with an optional label, excerpt, and actions.">
                <CatalogGroup>
                  <CatalogItem name="Page heading" excerpt="Used by pages and the docs reader.">
                    <Heading
                      size="page"
                      label="Workspace"
                      title="The dashboard."
                      excerpt="Everything your team needs, in one place."
                    />
                  </CatalogItem>
                  <CatalogItem
                    name="Page heading with action"
                    excerpt="Actions sit on the right and align to the bottom of the heading group.">
                    <Heading
                      size="page"
                      label="Project"
                      title="Project Atlas"
                      excerpt="A cross-functional initiative covering discovery, delivery, and launch across the next two quarters of the year."
                      actions={
                        <Button variant="ghost">
                          <ArrowLeft className="size-4" />
                          Back to projects
                        </Button>
                      }
                    />
                  </CatalogItem>
                  <CatalogItem name="Section heading" excerpt="Groups content inside a page.">
                    <Heading
                      size="section"
                      label="Workspace"
                      title="Recently added"
                      excerpt="Items added in the last 30 days."
                    />
                  </CatalogItem>
                  <CatalogItem name="Sub heading" excerpt="A smaller heading for dense sections.">
                    <Heading
                      size="sub"
                      title="Filters"
                      excerpt="Narrow the table without leaving the page."
                    />
                  </CatalogItem>
                </CatalogGroup>
              </Section>
            )}

            {active === "controls" && (
              <Section
                title="Buttons"
                description="Actions carry weight. The variant should match how important the action is and how destructive it can be.">
                <CatalogGroup>
                  <CatalogItem name="Primary" excerpt="The main action on a page or in a form.">
                    <Button>Primary action</Button>
                  </CatalogItem>
                  <CatalogItem
                    name="Secondary"
                    excerpt="A supporting action next to a primary one.">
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
                    excerpt="Default, compact, and inline controls for dense surfaces.">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button>Default size</Button>
                      <Button size="sm">Small size</Button>
                      <Button size="xs">Extra small</Button>
                    </div>
                  </CatalogItem>
                  <CatalogItem
                    name="Button group"
                    excerpt="Combine regular or icon buttons into one segmented control; both share the same height.">
                    <div className="flex flex-wrap items-center gap-3">
                      <GroupWrapper>
                        <Button variant="secondary">Day</Button>
                        <Button variant="secondary">Week</Button>
                        <Button variant="secondary">Month</Button>
                      </GroupWrapper>
                      <GroupWrapper>
                        <Button
                          variant="secondary"
                          shape="icon"
                          tooltip="Previous month"
                          aria-label="Previous month">
                          <ChevronLeft className="size-4" />
                        </Button>
                        <Button
                          variant="secondary"
                          shape="icon"
                          tooltip="Next month"
                          aria-label="Next month">
                          <ChevronRight className="size-4" />
                        </Button>
                      </GroupWrapper>
                    </div>
                  </CatalogItem>
                  <CatalogItem
                    name="Icon buttons"
                    excerpt="38px and 32px icon-only actions; both show their tooltip on hover.">
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" shape="icon" tooltip="More actions">
                        <MoreHorizontal className="size-4" />
                      </Button>
                      <Button variant="secondary" shape="icon" size="sm" tooltip="More actions">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </div>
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
                        <Plus className="size-4" /> Open workspace
                      </a>
                    </Button>
                  </CatalogItem>
                </CatalogGroup>
              </Section>
            )}

            {active === "forms" && (
              <React.Fragment>
                <Section
                  title="Text fields"
                  description="Single-line and multi-line inputs share labels, hints, and focus treatment.">
                  <CatalogGroup>
                    <CatalogItem
                      name="Text field"
                      excerpt="Single-line input with a label and an optional hint.">
                      <Field label="Full name" hint="Shown on your profile and in activity.">
                        <Input placeholder="Jane Cooper" />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Required field"
                      excerpt="A red asterisk marks fields that must be completed.">
                      <Field
                        label="Email"
                        hint="Required fields are marked with a red asterisk."
                        required>
                        <Input type="email" placeholder="jane@example.com" required />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Disabled field"
                      excerpt="The value stays readable while editing is blocked.">
                      <Field label="Account ID">
                        <Input placeholder="ACC-2041" disabled />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Failed field"
                      excerpt="The error replaces the hint and switches the control to the error border.">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Username" error="Use at least three characters.">
                          <Input defaultValue="ab" />
                        </Field>
                        <Field label="Notes" error="Notes cannot exceed 500 characters.">
                          <Textarea defaultValue="A note that is too long." />
                        </Field>
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="Input group"
                      excerpt="A field and its action share one border and one set of end radii.">
                      <GroupWrapper className="w-full max-w-md">
                        <Input className="min-w-0 flex-1" placeholder="Search records" />
                        <Button variant="secondary">Search</Button>
                      </GroupWrapper>
                    </CatalogItem>
                    <CatalogItem
                      name="Field with icons"
                      excerpt="Leading and trailing icons sit inside the field without shifting the text.">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Search">
                          <Input
                            type="search"
                            value={searchField}
                            placeholder="Search records"
                            onChange={(event) => {
                              setSearchField(event.target.value)
                            }}
                            onClear={() => {
                              setSearchField("")
                            }}
                          />
                        </Field>
                        <Field label="Copy reference">
                          <Input
                            defaultValue="RF-2041"
                            trailingIcon={
                              <button
                                type="button"
                                aria-label="Copy reference"
                                className="text-ink-muted transition-colors hover:text-ink"
                                onClick={() => {
                                  void navigator.clipboard.writeText("RF-2041")
                                  toast({
                                    title: "Copied",
                                    description: "Reference copied to the clipboard.",
                                    tone: "success",
                                  })
                                }}>
                                <Copy className="size-4" aria-hidden="true" />
                              </button>
                            }
                          />
                        </Field>
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="Password field"
                      excerpt="Password fields use the browser mask.">
                      <Field label="Password" hint="At least eight characters.">
                        <Input type="password" placeholder="••••••••" />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Textarea"
                      excerpt="Multi-line input for notes and longer descriptions.">
                      <Field label="Notes" hint="Visible to editors only.">
                        <Textarea placeholder="Add a note about this record…" />
                      </Field>
                    </CatalogItem>
                  </CatalogGroup>
                </Section>

                <Section
                  title="Selects"
                  description="Pickers for fixed sets, with icons, status dots, and grouped options.">
                  <CatalogGroup>
                    <CatalogItem
                      name="Select"
                      excerpt="A compact picker for a fixed set of options.">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Status">
                          <DropdownSelect
                            value={status}
                            onChange={setStatus}
                            options={statusOptions}
                          />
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
                      name="Select with icons"
                      excerpt="Options can carry a leading icon.">
                      <Field label="Category">
                        <DropdownSelect
                          value={iconSelect}
                          onChange={setIconSelect}
                          options={iconSelectOptions}
                        />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Select with dots"
                      excerpt="Status options use the same dots as badges.">
                      <Field label="Status">
                        <DropdownSelect
                          value={dotSelect}
                          onChange={setDotSelect}
                          options={dotSelectOptions}
                        />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Grouped select"
                      excerpt="Long lists can be grouped under labels.">
                      <Field label="Role or status">
                        <DropdownSelect
                          value={groupSelect}
                          onChange={setGroupSelect}
                          options={groupedSelectOptions}
                        />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Multi select"
                      excerpt="Checkbox options keep the menu open, and the trigger summarizes the selection.">
                      <Field label="Status">
                        <MultiSelect
                          value={multiValues}
                          onChange={setMultiValues}
                          options={statusOptions}
                        />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Combobox"
                      excerpt="A searchable picker for long lists; Enter chooses the first match.">
                      <Field label="Record">
                        <Combobox
                          value={comboboxValue}
                          onChange={setComboboxValue}
                          options={recordSelectOptions}
                        />
                      </Field>
                    </CatalogItem>
                    <CatalogItem
                      name="Multi combobox"
                      excerpt="Search and toggle several values without closing the list.">
                      <Field label="Records">
                        <MultiCombobox
                          value={multiCombobox}
                          onChange={setMultiCombobox}
                          options={recordSelectOptions}
                        />
                      </Field>
                    </CatalogItem>
                  </CatalogGroup>
                </Section>

                <Section
                  title="Filters"
                  description="Toolbar filters keep their selection in a popover and commit on apply.">
                  <CatalogGroup>
                    <CatalogItem
                      name="Filter button"
                      excerpt="Shows the selected values, clears from the trigger, and applies from the footer.">
                      <div className="flex flex-wrap items-center gap-2">
                        <DataTableFilter
                          filter={{
                            id: "status",
                            label: "Status",
                            options: statusOptions,
                            value: filterValues,
                            onChange: setFilterValues,
                          }}
                        />
                      </div>
                    </CatalogItem>
                  </CatalogGroup>
                </Section>

                <Section
                  title="Toggles and ranges"
                  description="Binary settings and bounded numeric ranges.">
                  <CatalogGroup>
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
                </Section>

                <Section
                  title="Choice cards"
                  description="Title, description, and control in one clickable container.">
                  <CatalogGroup>
                    <CatalogItem
                      name="Checkbox cards"
                      excerpt="Each card toggles independently, so several can be selected.">
                      <div className="w-full space-y-2">
                        <OptionCard
                          control="checkbox"
                          checked={includeArchived}
                          onChange={setIncludeArchived}
                          title="Include archived"
                          description="Show archived items in search results."
                        />
                        <OptionCard
                          control="checkbox"
                          checked={includeLost}
                          onChange={setIncludeLost}
                          title="Include deleted"
                          description="Keep deleted items visible in the list."
                        />
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="Switch card"
                      excerpt="Clicking anywhere in the container flips the switch.">
                      <OptionCard
                        control="switch"
                        checked={notifications}
                        onChange={setNotifications}
                        title="Email notifications"
                        description="Send a digest when items change."
                      />
                    </CatalogItem>
                    <CatalogItem
                      name="Radio cards"
                      excerpt="Each container selects its option inside a radio group.">
                      <RadioGroup
                        value={visibilityDemo}
                        onValueChange={setVisibilityDemo}
                        className="w-full space-y-2">
                        <OptionCard
                          control="radio"
                          value="public"
                          checked={visibilityDemo === "public"}
                          onChange={() => {
                            return setVisibilityDemo("public")
                          }}
                          title="Public"
                          description="Anyone with access can view the workspace."
                        />
                        <OptionCard
                          control="radio"
                          value="restricted"
                          checked={visibilityDemo === "restricted"}
                          onChange={() => {
                            return setVisibilityDemo("restricted")
                          }}
                          title="Restricted"
                          description="Only administrators can open the workspace."
                        />
                      </RadioGroup>
                    </CatalogItem>
                  </CatalogGroup>
                </Section>

                <Section
                  title="Validated form"
                  description="React Hook Form validates fields, renders inline errors, and drives the submit state.">
                  <CatalogGroup>
                    <CatalogItem
                      name="Complex form"
                      excerpt="Text, combobox, select, multi-select, radio cards, textarea, and switch, each with inline errors.">
                      <ValidatedFormExample />
                    </CatalogItem>
                  </CatalogGroup>
                </Section>
              </React.Fragment>
            )}

            {active === "display" && (
              <Section
                title="Badges"
                description="Badges label a state or a count. Solid badges carry a background; dot badges keep only the label and a status dot.">
                <CatalogGroup>
                  <CatalogItem
                    name="Solid"
                    excerpt="Soft backgrounds for roles, counts, and states.">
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
              </Section>
            )}

            {active === "display" && (
              <Section
                title="Details"
                description="Label and value pairs for data detail views. Use rows for long values, or a grid for compact metadata.">
                <CatalogGroup>
                  <CatalogItem
                    name="Info list"
                    excerpt="A definition list with a muted label column and dividers between rows.">
                    <InfoList className="max-w-md">
                      <InfoListItem label="Reference">PRJ-2041</InfoListItem>
                      <InfoListItem label="Owner">Avery Chen</InfoListItem>
                      <InfoListItem label="Status">
                        <Badge variant="success" type="dot">
                          Active
                        </Badge>
                      </InfoListItem>
                      <InfoListItem label="Website">
                        <TextLink href="#">example.com</TextLink>
                      </InfoListItem>
                    </InfoList>
                  </CatalogItem>
                  <CatalogItem
                    name="Info grid"
                    excerpt="Two columns with the label above each value, for short metadata that should scan quickly.">
                    <InfoList layout="grid">
                      <InfoListItem label="Reference">PRJ-2041</InfoListItem>
                      <InfoListItem label="Status">
                        <Badge variant="success" type="dot">
                          Active
                        </Badge>
                      </InfoListItem>
                      <InfoListItem label="Owner">Avery Chen</InfoListItem>
                      <InfoListItem label="Created">Nov 12, 2026</InfoListItem>
                      <InfoListItem label="Team">Design</InfoListItem>
                      <InfoListItem label="Priority">High</InfoListItem>
                    </InfoList>
                  </CatalogItem>
                  <CatalogItem
                    name="Three columns"
                    excerpt="The grid adds a third column on large screens, then falls back to two on small screens.">
                    <InfoList layout="grid" columns={3}>
                      <InfoListItem label="Reference">PRJ-2041</InfoListItem>
                      <InfoListItem label="Owner">Avery Chen</InfoListItem>
                      <InfoListItem label="Status">
                        <Badge variant="success" type="dot">
                          Active
                        </Badge>
                      </InfoListItem>
                      <InfoListItem label="Team">Design</InfoListItem>
                      <InfoListItem label="Created">Nov 12, 2026</InfoListItem>
                      <InfoListItem label="Priority">High</InfoListItem>
                    </InfoList>
                  </CatalogItem>
                  <CatalogItem
                    name="Without dividers"
                    excerpt="Drop the borders when the list already sits inside a divided block.">
                    <InfoList divided={false} className="max-w-md">
                      <InfoListItem label="Reference">PRJ-2041</InfoListItem>
                      <InfoListItem label="Owner">Avery Chen</InfoListItem>
                      <InfoListItem label="Status">
                        <Badge variant="success" type="dot">
                          Active
                        </Badge>
                      </InfoListItem>
                    </InfoList>
                  </CatalogItem>
                  <CatalogItem
                    name="In a card"
                    excerpt="The list inherits the card surface; the footer keeps the last update or an action.">
                    <Card>
                      <CardBody>
                        <InfoList>
                          <InfoListItem label="Reference">PRJ-2041</InfoListItem>
                          <InfoListItem label="Created">Nov 12, 2026</InfoListItem>
                          <InfoListItem label="Owner">Avery Chen</InfoListItem>
                          <InfoListItem label="Description">
                            A cross-functional initiative covering discovery, delivery, and launch.
                          </InfoListItem>
                        </InfoList>
                      </CardBody>
                      <CardFooter className="flex items-center justify-between text-xs text-ink-muted">
                        <span>Updated 3 days ago</span>
                        <TextLink href="#">View history</TextLink>
                      </CardFooter>
                    </Card>
                  </CatalogItem>
                </CatalogGroup>
              </Section>
            )}

            {active === "display" && (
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
            )}

            {active === "controls" && (
              <Section
                title="Ratings"
                description="Use the display rating for read-only summaries and the input for forms.">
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
              </Section>
            )}

            {active === "navigation" && (
              <React.Fragment>
                <Section
                  title="Tabs"
                  description="Underline tabs switch views inside a page and keep the active section obvious.">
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
                    <CatalogItem
                      name="Tabs with icons"
                      excerpt="Pair a small icon with each tab label.">
                      <ResponsiveTabs
                        items={iconTabItems}
                        value={iconTab}
                        onChange={setIconTab}
                        label="Icon tabs"
                      />
                    </CatalogItem>
                    <CatalogItem
                      name="Tabs with overflow"
                      excerpt="Keep three tabs visible; the remaining tabs open from the ellipsis menu.">
                      <ResponsiveTabs
                        items={overflowTabItems}
                        value={overflowTab}
                        onChange={setOverflowTab}
                        label="Overflow tabs"
                      />
                    </CatalogItem>
                    <CatalogItem
                      name="Tabs in a card"
                      excerpt="Tabs sit above the card content with the rail dividing both.">
                      <TabsCard />
                    </CatalogItem>
                  </CatalogGroup>
                </Section>

                <Section
                  title="Pill tabs"
                  description="Segmented tabs for compact, mutually exclusive views.">
                  <CatalogGroup>
                    <CatalogItem
                      name="Pill tabs"
                      excerpt="A segmented control with an animated active pill.">
                      <PillTabs
                        items={cardTabItems}
                        value={pillTab}
                        onChange={setPillTab}
                        label="Pill tabs"
                      />
                    </CatalogItem>
                    <CatalogItem
                      name="Pill tabs with icons"
                      excerpt="Pair a small icon with each pill label.">
                      <PillTabs
                        items={iconTabItems}
                        value={pillIconTab}
                        onChange={setPillIconTab}
                        label="Pill tabs with icons"
                      />
                    </CatalogItem>
                    <CatalogItem
                      name="Pill tabs with overflow"
                      excerpt="Keep three pills visible; the remaining pills open from the ellipsis menu.">
                      <PillTabs
                        items={overflowTabItems}
                        value={pillOverflowTab}
                        onChange={setPillOverflowTab}
                        label="Pill tabs with overflow"
                      />
                    </CatalogItem>
                  </CatalogGroup>
                </Section>

                <Section
                  title="Trees"
                  description="Collapsible navigation for nested sections. Every example composes the same tree primitives.">
                  <CatalogGroup>
                    <CatalogItem
                      name="Basic tree"
                      excerpt="Parents expand in place; leaves stay as plain rows.">
                      <div className="w-full max-w-64">
                        <TreeMenu aria-label="Workspace tree" defaultOpen={["workspace"]}>
                          <TreeMenuItem value="workspace" label="Workspace">
                            <TreeMenuItem value="documents" label="Documents" />
                            <TreeMenuItem value="templates" label="Templates" />
                            <TreeMenuItem value="tags" label="Tags" />
                          </TreeMenuItem>
                          <TreeMenuItem value="people" label="People" />
                          <TreeMenuItem value="settings" label="Settings" />
                        </TreeMenu>
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="With icons"
                      excerpt="A leading icon makes each branch easier to scan.">
                      <div className="w-full max-w-64">
                        <TreeMenu aria-label="Icon tree" defaultOpen={["workspace"]}>
                          <TreeMenuItem
                            value="workspace"
                            label="Workspace"
                            icon={<BookOpen className="size-4" />}>
                            <TreeMenuItem value="documents" label="Documents" />
                            <TreeMenuItem value="templates" label="Templates" />
                          </TreeMenuItem>
                          <TreeMenuItem
                            value="people"
                            label="People"
                            icon={<Users className="size-4" />}
                          />
                          <TreeMenuItem
                            value="settings"
                            label="Settings"
                            icon={<Bolt className="size-4" />}
                          />
                        </TreeMenu>
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="With badge counts"
                      excerpt="Counts sit at the end of a row and follow the same badge component.">
                      <div className="w-full max-w-64">
                        <TreeMenu aria-label="Badge tree" defaultOpen={["workspace"]}>
                          <TreeMenuItem
                            value="workspace"
                            label="Workspace"
                            icon={<BookOpen className="size-4" />}
                            badge={24}>
                            <TreeMenuItem value="documents" label="Documents" badge={24} />
                            <TreeMenuItem value="templates" label="Templates" badge={8} />
                            <TreeMenuItem value="tags" label="Tags" badge={12} />
                          </TreeMenuItem>
                          <TreeMenuItem
                            value="people"
                            label="People"
                            icon={<Users className="size-4" />}
                            badge={5}
                          />
                          <TreeMenuItem
                            value="review"
                            label="Needs review"
                            icon={<Tag className="size-4" />}
                            badge={3}
                          />
                        </TreeMenu>
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="Default open"
                      excerpt="Open nested branches before the user interacts.">
                      <div className="w-full max-w-64">
                        <TreeMenu
                          aria-label="Default open tree"
                          defaultOpen={["workspace", "projects"]}>
                          <TreeMenuItem
                            value="workspace"
                            label="Workspace"
                            icon={<BookOpen className="size-4" />}>
                            <TreeMenuItem value="fiction" label="Fiction">
                              <TreeMenuItem value="fantasy" label="Fantasy" />
                              <TreeMenuItem value="science-fiction" label="Science fiction" />
                            </TreeMenuItem>
                            <TreeMenuItem value="non-fiction" label="Non-fiction" />
                          </TreeMenuItem>
                          <TreeMenuItem
                            value="people"
                            label="People"
                            icon={<Users className="size-4" />}
                          />
                        </TreeMenu>
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="Multiple open"
                      excerpt="Any number of branches stay open at the same time.">
                      <div className="w-full max-w-64">
                        <TreeMenu
                          aria-label="Multiple open tree"
                          defaultOpen={["workspace", "projects"]}>
                          <TreeMenuItem value="workspace" label="Workspace">
                            <TreeMenuItem value="documents" label="Documents" />
                            <TreeMenuItem value="templates" label="Templates" />
                          </TreeMenuItem>
                          <TreeMenuItem value="fiction" label="Fiction">
                            <TreeMenuItem value="fantasy" label="Fantasy" />
                            <TreeMenuItem value="mystery" label="Mystery" />
                          </TreeMenuItem>
                          <TreeMenuItem value="settings" label="Settings" />
                        </TreeMenu>
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="Single open"
                      excerpt="Opening a branch closes the previous one, like an accordion.">
                      <div className="w-full max-w-64">
                        <TreeMenu
                          aria-label="Single open tree"
                          type="single"
                          defaultOpen={["workspace"]}>
                          <TreeMenuItem value="workspace" label="Workspace">
                            <TreeMenuItem value="documents" label="Documents" />
                            <TreeMenuItem value="templates" label="Templates" />
                          </TreeMenuItem>
                          <TreeMenuItem value="people" label="People">
                            <TreeMenuItem value="active" label="Active" />
                            <TreeMenuItem value="invited" label="Invited" />
                          </TreeMenuItem>
                          <TreeMenuItem value="settings" label="Settings">
                            <TreeMenuItem value="profile" label="Profile" />
                            <TreeMenuItem value="shortcuts" label="Shortcuts" />
                          </TreeMenuItem>
                        </TreeMenu>
                      </div>
                    </CatalogItem>
                    <CatalogItem
                      name="Combined"
                      excerpt="Icons, counts, nested levels, and an active row together.">
                      <div className="w-full max-w-64">
                        <TreeMenu
                          aria-label="Combined tree"
                          activeValue="templates"
                          defaultOpen={["workspace", "projects"]}>
                          <TreeMenuItem
                            value="workspace"
                            label="Workspace"
                            icon={<BookOpen className="size-4" />}
                            badge={24}>
                            <TreeMenuItem value="documents" label="Documents" badge={24} />
                            <TreeMenuItem value="templates" label="Templates" badge={8} />
                            <TreeMenuItem value="projects" label="Projects" badge={6}>
                              <TreeMenuItem value="design" label="Design" badge={3} />
                              <TreeMenuItem value="engineering" label="Engineering" badge={3} />
                            </TreeMenuItem>
                          </TreeMenuItem>
                          <TreeMenuItem
                            value="people"
                            label="People"
                            icon={<Users className="size-4" />}
                            badge={5}
                          />
                          <TreeMenuItem
                            value="settings"
                            label="Settings"
                            icon={<Bolt className="size-4" />}
                          />
                        </TreeMenu>
                      </div>
                    </CatalogItem>
                  </CatalogGroup>
                </Section>
              </React.Fragment>
            )}
          </React.Fragment>

          {active === "surfaces" && (
            <React.Fragment>
              <Section
                title="Cards"
                description="Cards are a last resort, not the default container. Prefer spacing, dividers, and headings for hierarchy.">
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
                    <Card>
                      <CardBody>
                        <h3 className="font-medium text-ink">Summary</h3>
                        <p className="mt-1 text-sm leading-6 text-ink-muted">
                          The body carries the main content and the footer keeps structure at the
                          edge.
                        </p>
                      </CardBody>
                      <CardFooter className="flex items-center justify-between text-xs text-ink-muted">
                        <span>Updated today</span>
                        <TextLink href="#">Review</TextLink>
                      </CardFooter>
                    </Card>
                  </CatalogItem>
                </CatalogGroup>
              </Section>

              <Section
                title="Alerts"
                description="Alerts stay in the content flow. Each tone keeps a semantic footer strip for the status label.">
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
                    <Alert tone="warning" title="Review required">
                      This action may affect other records.
                    </Alert>
                  </CatalogItem>
                  <CatalogItem name="Error" excerpt="Explains a failed request or blocked action.">
                    <Alert tone="error" title="Could not save">
                      The request could not be completed.
                    </Alert>
                  </CatalogItem>
                </CatalogGroup>
              </Section>

              <Section
                title="States"
                description="Reusable messages for empty, error, and access states.">
                <CatalogGroup>
                  <CatalogItem name="Empty" excerpt="No data yet, with a clear next action.">
                    <EmptyState
                      icon={Inbox}
                      title="No records yet"
                      description="Create the first record to get started."
                    />
                  </CatalogItem>
                  <CatalogItem name="Error" excerpt="A failed request with a recovery action.">
                    <ErrorState
                      description="The data could not be loaded. Check your connection and try again."
                      action={<Button variant="secondary">Retry</Button>}
                    />
                  </CatalogItem>
                  <CatalogItem name="Not found" excerpt="The requested page does not exist.">
                    <StateMessage
                      icon={FileQuestion}
                      title="Page not found"
                      description="The page you are looking for does not exist or has moved."
                      actions={<Button variant="secondary">Go back</Button>}
                    />
                  </CatalogItem>
                  <CatalogItem
                    name="Forbidden"
                    excerpt="The account lacks permission for this view.">
                    <StateMessage
                      icon={ShieldX}
                      tone="warning"
                      title="Access required"
                      description="Your account does not have permission to view this page."
                    />
                  </CatalogItem>
                </CatalogGroup>
              </Section>
            </React.Fragment>
          )}

          {active === "overlays" && (
            <React.Fragment>
              <Section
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
                      <DialogContent className="flex max-h-svh flex-col gap-4">
                        <DialogHeader className="gap-y-2">
                          <DialogTitle>New acquisition</DialogTitle>
                          <DialogDescription>
                            The body scrolls when the form exceeds the dialog height.
                          </DialogDescription>
                        </DialogHeader>
                        <form
                          className="flex min-h-0 flex-1 flex-col gap-4"
                          onSubmit={(event) => {
                            event.preventDefault()
                          }}>
                          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
                            <Field label="Title" required>
                              <Input placeholder="Website redesign" />
                            </Field>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <Field label="Owner" required>
                                <Input placeholder="Avery Chen" />
                              </Field>
                              <Field label="Reference">
                                <Input placeholder="PRJ-1234" />
                              </Field>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <Field label="Team">
                                <Input placeholder="Design" />
                              </Field>
                              <Field label="Start year">
                                <Input type="number" placeholder="2026" />
                              </Field>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <Field label="Region">
                                <Input placeholder="North America" />
                              </Field>
                              <Field label="Priority">
                                <Input placeholder="High" />
                              </Field>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <Field label="Status">
                                <DropdownSelect
                                  value={status}
                                  onChange={setStatus}
                                  options={statusOptions}
                                />
                              </Field>
                              <Field label="Type">
                                <Input placeholder="Internal" />
                              </Field>
                            </div>
                            <Field label="Notes">
                              <Textarea rows={3} placeholder="Context, goals, or constraints." />
                            </Field>
                          </div>
                          <DialogFooter>
                            <Button type="button" variant="secondary">
                              Cancel
                            </Button>
                            <Button type="submit">
                              <ArrowUpRight className="size-4" />
                              Save project
                            </Button>
                          </DialogFooter>
                        </form>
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
                            This removes it permanently and cannot be undone.
                          </span>
                        </React.Fragment>
                      }
                      confirmLabel="Delete record"
                      tone="danger"
                      onConfirm={() => {
                        return toast({
                          title: "Record deleted",
                          description: "The demo record was removed from the list.",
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
                          <DrawerTitle>Record details</DrawerTitle>
                        </DrawerHeader>
                        <DrawerBody>
                          <p className="text-sm text-ink-muted">
                            Sheets are used for record and account detail edits.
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
                            shape="icon"
                            size="sm"
                            onClick={() => {
                              return setNavOpen(false)
                            }}
                            tooltip="Close navigation">
                            <X className="size-4" aria-hidden="true" />
                          </Button>
                        </div>
                        <nav className="space-y-1">
                          {["Overview", "Projects", "Components"].map((item) => (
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
                    excerpt="One surface for completed work, context, risk, and failures.">
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="secondary"
                        onClick={() => {
                          return toast({
                            title: "Record added",
                            description: "The list has been refreshed.",
                            tone: "success",
                          })
                        }}>
                        <Check className="size-4" />
                        Success
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => {
                          return toast({
                            title: "Sync in progress",
                            description: "Changes will appear as soon as they are indexed.",
                            tone: "info",
                          })
                        }}>
                        <Info className="size-4" />
                        Info
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => {
                          return toast({
                            title: "Limit reached",
                            description: "Remove an item before adding another.",
                            tone: "warning",
                          })
                        }}>
                        <TriangleAlert className="size-4" />
                        Warning
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => {
                          return toast({
                            title: "Could not save record",
                            description: "The connection was interrupted. Try again.",
                            tone: "error",
                          })
                        }}>
                        <OctagonAlert className="size-4" />
                        Error
                      </Button>
                    </div>
                  </CatalogItem>
                </CatalogGroup>
              </Section>

              <Section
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
                          Edit record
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
                          Notify people
                        </DropdownMenuCheckboxItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuRadioGroup value={radio} onValueChange={setRadio}>
                          <DropdownMenuRadioItem
                            value="active"
                            iconType="none"
                            icon={<span className="size-1.5 rounded-full bg-emerald-500" />}>
                            Active
                          </DropdownMenuRadioItem>
                          <DropdownMenuRadioItem
                            value="pending"
                            iconType="none"
                            icon={<span className="size-1.5 rounded-full bg-sky-500" />}>
                            Pending
                          </DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem icon={<Trash2 className="size-4" />} tone="danger">
                          Delete record
                        </DropdownMenuItem>
                        <DropdownMenuFooter>Actions apply to the selected row</DropdownMenuFooter>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </CatalogItem>
                </CatalogGroup>
              </Section>

              <Section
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
                          <p className="text-sm font-medium text-ink">Project Atlas</p>
                          <p className="text-xs text-ink-muted">Avery Chen · 2026</p>
                        </div>
                      }
                      footer={<TextLink href="#">Open in workspace</TextLink>}>
                      <Avatar name="Avery Chen" tabIndex={0} aria-label="Avery Chen" />
                    </HoverPopover>
                  </CatalogItem>
                </CatalogGroup>
              </Section>

              <Section
                title="Command bar"
                description="Bulk actions appear in a compact bar with keyboard shortcuts.">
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
              </Section>
            </React.Fragment>
          )}

          {active === "display" && (
            <Section
              title="Progress"
              description="Progress indicators use the same semantic tokens and stay theme-aware.">
              <CatalogGroup>
                <CatalogItem
                  name="Progress bar"
                  excerpt="Linear progress for a single known value.">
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
          )}

          {active === "charts" && (
            <React.Fragment>
              <Section
                title="Charts"
                description="Charts use semantic tokens, stay theme-aware, and keep their text at text-xs.">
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
            </React.Fragment>
          )}

          {active === "tables" && <TablesTab />}
        </ContentLayout>
      </div>
    </PageLayout>
  )
}
