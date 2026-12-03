import {
  ArrowUpRight,
  AtSign,
  Building2,
  CalendarDays,
  CreditCard,
  Download,
  MessageSquare,
  Pencil,
  Plus,
  Rocket,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  UserRound,
} from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { GroupWrapper } from "@/components/controls/group-wrapper"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { Avatar, AvatarGroup } from "@/components/foundations/avatar"
import { Heading } from "@/components/foundations/heading"
import { TextLink } from "@/components/foundations/text-link"
import { ContentLayout } from "@/components/layout/content-layout"
import { FormGrid } from "@/components/layout/form-grid"
import { InfoList, InfoListItem } from "@/components/layout/info-list"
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
    <span className={cn("flex size-6 items-center justify-center p-1 text-ink-muted", className)}>
      <Icon className="size-full" aria-hidden="true" />
    </span>
  )
}

const timelineSteps: StepperStep[] = [
  {
    value: "mention",
    title: (
      <span className="inline-flex items-center gap-2">
        <Avatar name="Esther Howard" />
        <span>
          Esther Howard mentioned you in <TextLink href="#">Design</TextLink>
        </span>
      </span>
    ),
    meta: "9:20 AM",
    indicator: <TimelineIcon icon={AtSign} />,
    content: (
      <div className="rounded-md bg-surface-muted px-3 py-2 text-sm leading-6 text-ink">
        Ran into an issue with the dashboard loading state — it keeps glitching when switching
        between tabs. I recorded a quick voice note to tell you what I mean{" "}
        <span className="font-medium text-accent-surface">@ikjoshua</span>
      </div>
    ),
  },
  {
    value: "join",
    title: (
      <span className="inline-flex items-center gap-2">
        <Avatar name="Kamron" />
        <span>
          Kamron asked to join <TextLink href="#">Product Development</TextLink>
        </span>
      </span>
    ),
    meta: "10:49 AM",
    indicator: <TimelineIcon icon={UserPlus} />,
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
          <AvatarGroup max={3}>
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
    title: (
      <span className="inline-flex items-center gap-2">
        <Avatar name="Arthur Taylor" />
        <span>
          Arthur Taylor uploaded a file in <TextLink href="#">Marketing</TextLink>
        </span>
      </span>
    ),
    meta: "1:24 PM",
    indicator: <TimelineIcon icon={Upload} />,
    content: (
      <GroupWrapper className="w-full max-w-sm">
        <div className="shiori-field flex min-w-0 flex-1 items-center gap-2">
          <span className="truncate text-ink">file_documents.csv</span>
          <span className="shrink-0 text-xs text-ink-muted">CSV · 3.2 MB</span>
        </div>
        <Button variant="secondary" shape="icon" tooltip="Download file">
          <Download />
        </Button>
      </GroupWrapper>
    ),
  },
  {
    value: "comments",
    title: (
      <span className="inline-flex items-center gap-2">
        <Avatar name="Theresa Jacobs" />
        <span>
          2 new comments on project <TextLink href="#">Design Review</TextLink>
        </span>
      </span>
    ),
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

type Change = {
  field: string
  before?: string
  after?: string
}

const projectChanges: Change[] = [
  { field: "Name", before: "Project Atlas", after: "Project Atlas v2" },
  { field: "Status", before: "Draft", after: "Active" },
  { field: "Owner", before: "Jordan Blake", after: "Avery Chen" },
  { field: "Visibility", before: "Private", after: "Workspace" },
  { field: "Tags", before: "Internal", after: "Product, Priority" },
]

const createdFields: Change[] = [
  { field: "Source", after: "Template" },
  { field: "Visibility", after: "Workspace" },
]

function StepLink({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-medium text-accent-surface">
      {children}
      <ArrowUpRight className="ml-0.5 inline size-3.5 align-middle" aria-hidden="true" />
    </span>
  )
}

const auditSteps: StepperStep[] = [
  {
    value: "updated",
    title: (
      <span className="inline-flex items-center gap-2">
        <Avatar name="Avery Chen" />
        <span>
          Avery Chen updated {projectChanges.length} fields on <StepLink>Project Atlas</StepLink>
        </span>
      </span>
    ),
    meta: "2 minutes ago",
    indicator: <TimelineIcon icon={Pencil} />,
    content: (
      <div className="space-y-3">
        <p className="text-sm leading-5 text-ink-muted">
          The project name, status, owner, visibility, and tags were changed.
        </p>
        <Card>
          <CardBody className="max-h-64 overflow-y-auto p-3">
            <InfoList layout="grid" columns={3} className="gap-x-6 gap-y-3">
              {projectChanges.map((change) => {
                return (
                  <InfoListItem key={change.field} label={change.field}>
                    <div className="space-y-0.5">
                      <span className="block text-xs text-ink-muted">{change.before}</span>
                      <span className="block text-xs font-medium text-ink">{change.after}</span>
                    </div>
                  </InfoListItem>
                )
              })}
            </InfoList>
          </CardBody>
          <CardFooter className="text-xs text-ink-muted">Property changes</CardFooter>
        </Card>
      </div>
    ),
  },
  {
    value: "created",
    title: (
      <span className="inline-flex items-center gap-2">
        <Avatar name="Jordan Blake" />
        <span>
          Jordan Blake created <StepLink>Design Review</StepLink>
        </span>
      </span>
    ),
    meta: "1 hour ago",
    indicator: <TimelineIcon icon={Plus} />,
    content: (
      <div className="space-y-3">
        <p className="text-sm leading-5 text-ink-muted">
          The project was created from a template and is visible to the workspace.
        </p>
        <dl className="space-y-2">
          {createdFields.map((field) => {
            return (
              <div key={field.field} className="flex gap-4">
                <dt className="w-24 shrink-0 text-xs font-medium text-ink">{field.field}</dt>
                <dd className="min-w-0 flex-1 text-sm text-ink-muted">{field.after}</dd>
              </div>
            )
          })}
        </dl>
      </div>
    ),
  },
  {
    value: "permission",
    title: (
      <span className="inline-flex items-center gap-2">
        <Avatar name="Riley Park" />
        <span>
          Riley Park changed permissions for <StepLink>Billing</StepLink>
        </span>
      </span>
    ),
    meta: "Yesterday",
    indicator: <TimelineIcon icon={ShieldCheck} />,
    content: (
      <div className="space-y-3">
        <p className="text-sm leading-5 text-ink-muted">
          Sam Rivera can now edit billing instead of only viewing it.
        </p>
        <p className="text-sm text-ink-muted">
          Role <span>Viewer</span> to <span className="font-medium text-ink">Editor</span>
        </p>
      </div>
    ),
  },
  {
    value: "deleted",
    title: (
      <span className="inline-flex items-center gap-2">
        <Avatar name="Sam Rivera" />
        <span>
          Sam Rivera deleted <StepLink>Archive 2025</StepLink>
        </span>
      </span>
    ),
    meta: "3 days ago",
    indicator: <TimelineIcon icon={Trash2} />,
    content: (
      <div className="space-y-3">
        <p className="text-sm leading-5 text-ink-muted">
          The archive and its 12 records were removed from the workspace. It can be restored for 30
          days.
        </p>
        <Button variant="secondary" size="sm">
          Restore archive
        </Button>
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
                readOnly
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
