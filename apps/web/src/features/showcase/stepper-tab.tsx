import {
  Building2,
  CalendarDays,
  CreditCard,
  MessageSquare,
  Pencil,
  Plus,
  Rocket,
  ShieldCheck,
  Trash2,
  Upload,
  UserRound,
} from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Badge } from "@/components/display/badge"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { Avatar, AvatarGroup } from "@/components/foundations/avatar"
import { Heading } from "@/components/foundations/heading"
import { ContentLayout } from "@/components/layout/content-layout"
import { FormGrid } from "@/components/layout/form-grid"
import { Stepper, type StepperStep, type StepperTone } from "@/components/navigation/stepper"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { Section } from "@/components/surfaces/section"
import { cn } from "@/lib/format"

const steps: StepperStep[] = [
  { value: "profile", title: "Profile", description: "Name, photo, and contact details" },
  { value: "workspace", title: "Workspace", description: "Team, roles, and preferences" },
  { value: "billing", title: "Billing", description: "Plan and payment method" },
  { value: "review", title: "Review", description: "Confirm and finish" },
]

const iconSteps: StepperStep[] = [
  {
    value: "profile",
    title: "Profile",
    description: "Name, photo, and contact details",
    icon: UserRound,
  },
  {
    value: "workspace",
    title: "Workspace",
    description: "Team, roles, and preferences",
    icon: Building2,
  },
  {
    value: "billing",
    title: "Billing",
    description: "Plan and payment method",
    icon: CreditCard,
  },
  {
    value: "review",
    title: "Review",
    description: "Confirm and finish",
    icon: Rocket,
  },
]

const compactSteps: StepperStep[] = [
  { value: "profile", title: "Profile" },
  { value: "workspace", title: "Workspace" },
  { value: "billing", title: "Billing" },
  { value: "review", title: "Review" },
]

function TimelineIcon({ icon: Icon, className }: { icon: React.ElementType; className?: string }) {
  return (
    <span
      className={cn(
        "flex size-6 items-center justify-center rounded-full border border-line bg-surface text-ink-muted",
        className,
      )}>
      <Icon className="size-3.5" aria-hidden="true" />
    </span>
  )
}

const timelineSteps: StepperStep[] = [
  {
    value: "mention",
    title: "Esther Howard mentioned you",
    meta: "9:20 AM",
    description: (
      <Badge variant="neutral" type="dot">
        Design
      </Badge>
    ),
    indicator: <Avatar name="Esther Howard" className="size-6" />,
    content: (
      <div className="border-l-2 border-accent-surface bg-surface py-2 pl-3 text-sm leading-6 text-ink">
        Ran into an issue with the dashboard loading state — it keeps glitching when switching
        between tabs. I recorded a quick voice note to tell you what I mean{" "}
        <span className="font-medium text-accent-surface">@ikjoshua</span>
      </div>
    ),
  },
  {
    value: "join",
    title: "Kamron asked to join Product_Dev",
    meta: "10:49 AM",
    indicator: <Avatar name="Kamron" className="size-6" />,
    content: (
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" size="sm">
          Deny
        </Button>
        <Button size="sm">Approve</Button>
      </div>
    ),
  },
  {
    value: "events",
    title: "You have 4 events today",
    meta: "12:29 PM",
    indicator: <TimelineIcon icon={CalendarDays} />,
    content: (
      <Card>
        <CardBody className="flex items-center justify-between gap-3 p-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink">Weekly Team Sync</p>
            <p className="text-xs text-ink-muted">11:00 AM - 10:50 AM</p>
          </div>
          <AvatarGroup size="sm" max={3}>
            <Avatar name="Avery Chen" />
            <Avatar name="Jordan Blake" />
            <Avatar name="Riley Park" />
            <Avatar name="Sam Rivera" />
          </AvatarGroup>
        </CardBody>
        <CardFooter className="flex items-center justify-between text-xs text-ink-muted">
          <span>Calendar</span>
          <span>4 attendees</span>
        </CardFooter>
      </Card>
    ),
  },
  {
    value: "upload",
    title: "Arthur Taylor uploaded file_documents.csv",
    meta: "1:24 PM",
    description: (
      <Badge variant="neutral" type="dot">
        Marketing
      </Badge>
    ),
    indicator: <TimelineIcon icon={Upload} />,
    content: <p className="text-xs text-ink-muted">CSV · 3.2 MB</p>,
  },
  {
    value: "comments",
    title: "2 new comments on project Design Review",
    meta: "3:42 PM",
    indicator: <TimelineIcon icon={MessageSquare} />,
    content: (
      <div className="text-sm leading-6 text-ink-muted">
        <p>
          <span className="font-medium text-ink">Theresa Jacobs</span> Got it, thanks for the clip.
          Looks like the animation loop is not resetting properly.
        </p>
      </div>
    ),
  },
]

type AuditChange = {
  field: string
  before: string
  after: string
}

const projectChanges: AuditChange[] = [
  { field: "Name", before: "Project Atlas", after: "Project Atlas v2" },
  { field: "Status", before: "Draft", after: "Active" },
  { field: "Owner", before: "Jordan Blake", after: "Avery Chen" },
  { field: "Visibility", before: "Private", after: "Workspace" },
  { field: "Tags", before: "internal", after: "product, priority" },
]

function AuditDiff({ changes }: { changes: AuditChange[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <dl className="max-h-48 divide-y divide-line overflow-y-auto">
        {changes.map((change) => {
          return (
            <div
              key={change.field}
              className="grid gap-1 px-3 py-2 text-xs sm:grid-cols-3 sm:gap-3">
              <dt className="text-ink-muted">{change.field}</dt>
              <dd className="space-y-0.5 sm:col-span-2">
                <span className="block text-ink-muted line-through">{change.before}</span>
                <span className="block font-medium text-ink">{change.after}</span>
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}

const auditSteps: StepperStep[] = [
  {
    value: "updated",
    title: 'Updated "Project Atlas"',
    meta: "2 minutes ago",
    description: "Avery Chen",
    indicator: <TimelineIcon icon={Pencil} />,
    content: (
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="neutral">Updated</Badge>
          <span className="text-xs text-ink-muted">{projectChanges.length} fields changed</span>
          <span className="text-xs text-ink-muted">projects/atlas</span>
        </div>
        <AuditDiff changes={projectChanges} />
      </div>
    ),
  },
  {
    value: "created",
    title: 'Created "Design Review"',
    meta: "1 hour ago",
    description: "Jordan Blake",
    indicator: <TimelineIcon icon={Plus} />,
    content: (
      <div className="space-y-2">
        <Badge variant="neutral">Created</Badge>
        <dl className="divide-y divide-line text-xs">
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-ink-muted">Source</dt>
            <dd className="text-ink">Template</dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-2">
            <dt className="text-ink-muted">Visibility</dt>
            <dd className="text-ink">Workspace</dd>
          </div>
        </dl>
      </div>
    ),
  },
  {
    value: "permission",
    title: 'Changed access for "Billing"',
    meta: "Yesterday",
    description: "Riley Park",
    indicator: <TimelineIcon icon={ShieldCheck} />,
    content: (
      <div className="space-y-2">
        <Badge variant="neutral">Access changed</Badge>
        <p className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
          <span className="text-ink">Sam Rivera</span>
          <span>moved from</span>
          <span className="line-through">Viewer</span>
          <span>→</span>
          <span className="font-medium text-ink">Editor</span>
        </p>
      </div>
    ),
  },
  {
    value: "deleted",
    title: 'Deleted "Archive 2025"',
    meta: "3 days ago",
    description: "Sam Rivera",
    indicator: <TimelineIcon icon={Trash2} />,
    content: (
      <div className="space-y-2">
        <Badge variant="neutral">Deleted</Badge>
        <p className="text-xs text-ink-muted">12 records were removed. Restorable for 30 days.</p>
      </div>
    ),
  },
]

const collapsibleSteps: StepperStep[] = [
  {
    value: "profile",
    title: "Profile",
    description: "Who is this workspace for?",
    content: (
      <FormGrid columns={1} className="max-w-sm">
        <Field label="Full name">
          <Input defaultValue="Avery Chen" placeholder="Full name" />
        </Field>
        <Field label="Email" hint="Used for workspace invites.">
          <Input type="email" defaultValue="avery@example.com" placeholder="Email" />
        </Field>
      </FormGrid>
    ),
  },
  {
    value: "workspace",
    title: "Workspace",
    description: "Name the team and choose a default role.",
    content: (
      <FormGrid columns={1} className="max-w-sm">
        <Field label="Workspace name" hint="Appears in the sidebar and invites.">
          <Input defaultValue="Shiori Studio" placeholder="Workspace name" />
        </Field>
        <Field label="Workspace URL">
          <Input defaultValue="shiori-studio" placeholder="workspace-url" />
        </Field>
      </FormGrid>
    ),
  },
  {
    value: "billing",
    title: "Billing",
    description: "Pick a plan and add a payment method.",
    content: (
      <FormGrid columns={1} className="max-w-sm">
        <Field label="Plan" hint="You can change the plan at any time from settings.">
          <Input defaultValue="Team" placeholder="Plan" />
        </Field>
        <Field label="Payment method">
          <Input defaultValue="Visa ending 4242" placeholder="Payment method" />
        </Field>
      </FormGrid>
    ),
  },
  {
    value: "review",
    title: "Review",
    description: "Confirm the details and finish.",
    content: (
      <FormGrid columns={1} className="max-w-sm">
        <Field label="Workspace" hint="Finish to open the workspace.">
          <Input defaultValue="Shiori Studio" readOnly placeholder="Workspace" />
        </Field>
      </FormGrid>
    ),
  },
]

const tones: StepperTone[] = ["accent", "success", "warning"]

export function StepperTab() {
  const [horizontal, setHorizontal] = React.useState("workspace")
  const [vertical, setVertical] = React.useState("billing")
  const [icons, setIcons] = React.useState("workspace")
  const [verticalCollapsible, setVerticalCollapsible] = React.useState("profile")
  const [horizontalCollapsible, setHorizontalCollapsible] = React.useState("workspace")

  return (
    <ContentLayout>
      <Section
        title="Horizontal"
        description="Steps move left to right. No rail is used here so long labels keep their width."
        splitLayout={false}>
        <Stepper steps={steps} value={horizontal} onValueChange={setHorizontal} showRail={false} />
      </Section>

      <Section
        title="Vertical"
        description="The same states stack top to bottom, with a connector between each indicator."
        splitLayout={false}>
        <div className="max-w-md">
          <Stepper
            steps={steps}
            value={vertical}
            onValueChange={setVertical}
            orientation="vertical"
          />
        </div>
      </Section>

      <Section
        title="Timeline"
        description="Use the vertical rail as an activity feed with custom avatar or icon indicators, a neutral rail, and free-form content."
        splitLayout={false}>
        <div className="space-y-8">
          <div>
            <Heading
              size="sub"
              title="Activity"
              excerpt="A feed of mentions, requests, events, uploads, and comments."
            />
            <div className="max-w-2xl">
              <Stepper
                steps={timelineSteps}
                defaultValue="mention"
                orientation="vertical"
                variant="custom"
                progress={false}
              />
            </div>
          </div>
          <div>
            <Heading
              size="sub"
              title="Audit log"
              excerpt="Track resource changes with a diff-style body and action badges."
            />
            <div className="max-w-2xl">
              <Stepper
                steps={auditSteps}
                defaultValue="updated"
                orientation="vertical"
                variant="custom"
                progress={false}
                collapsible
              />
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Icons"
        description="Icon indicators use a compact 24px footprint, with the completed check replacing the icon."
        splitLayout={false}>
        <Stepper
          steps={iconSteps}
          value={icons}
          onValueChange={setIcons}
          variant="icon"
          showRail={false}
        />
      </Section>

      <Section
        title="Tones"
        description="Completed and current indicators can use the status tone while upcoming steps stay muted. Compact rows keep the rail."
        splitLayout={false}>
        <div>
          <Heading
            size="sub"
            title="Status tones"
            excerpt="Accent is the default; success and warning recolor the active indicators and the completed rail."
          />
          <div className="space-y-6">
            {tones.map((tone) => {
              return (
                <div key={tone} className="space-y-2">
                  <p className="text-xs font-medium text-ink-muted capitalize">{tone}</p>
                  <Stepper steps={compactSteps} defaultValue="workspace" tone={tone} />
                </div>
              )
            })}
          </div>
        </div>
      </Section>

      <Section
        title="Expand and collapse"
        description="Steps with content expand when selected. Selecting the current step again collapses the panel."
        splitLayout={false}>
        <div className="space-y-8">
          <div>
            <Heading
              size="sub"
              title="Vertical"
              excerpt="The panel opens beneath the step content, inside the vertical rail."
            />
            <div className="max-w-md">
              <Stepper
                steps={collapsibleSteps}
                value={verticalCollapsible}
                onValueChange={setVerticalCollapsible}
                orientation="vertical"
                collapsible
              />
            </div>
          </div>
          <div>
            <Heading
              size="sub"
              title="Horizontal"
              excerpt="The panel opens below the full row so the step labels stay on one line."
            />
            <Stepper
              steps={collapsibleSteps.slice(0, 3)}
              value={horizontalCollapsible}
              onValueChange={setHorizontalCollapsible}
              collapsible
              showRail={false}
            />
          </div>
        </div>
      </Section>
    </ContentLayout>
  )
}
