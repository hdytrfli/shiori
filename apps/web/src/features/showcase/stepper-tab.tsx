import {
  Building2,
  CalendarDays,
  CreditCard,
  MessageSquare,
  Rocket,
  Upload,
  UserRound,
} from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { Avatar, AvatarGroup } from "@/components/foundations/avatar"
import { IconTile } from "@/components/foundations/icon-tile"
import { ContentLayout } from "@/components/layout/content-layout"
import { FormGrid } from "@/components/layout/form-grid"
import { Stepper, type StepperStep, type StepperTone } from "@/components/navigation/stepper"
import { Section } from "@/components/surfaces/section"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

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

const timelineSteps: StepperStep[] = [
  {
    value: "mention",
    title: "Esther Howard mentioned you",
    description: "in #Design · 9:20 AM",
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
    description: "10:49 AM",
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
    description: "12:29 PM",
    indicator: <IconTile icon={CalendarDays} className="size-6" />,
    content: (
      <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3">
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
      </div>
    ),
  },
  {
    value: "upload",
    title: "Arthur Taylor uploaded file_documents.csv",
    description: "in #Marketing · 1:24 PM",
    indicator: <IconTile icon={Upload} className="size-6" />,
    content: <p className="text-xs text-ink-muted">CSV · 3.2 MB</p>,
  },
  {
    value: "comments",
    title: "2 new comments on project Design Review",
    description: "3:42 PM",
    indicator: <IconTile icon={MessageSquare} className="size-6" />,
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
        <div className="max-w-2xl">
          <Stepper
            steps={timelineSteps}
            defaultValue="mention"
            orientation="vertical"
            variant="custom"
            progress={false}
          />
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
        <CatalogGroup>
          <CatalogItem
            name="Status tones"
            excerpt="Accent is the default; success and warning recolor the active indicators and the completed rail.">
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
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Expand and collapse"
        description="Steps with content expand when selected. Selecting the current step again collapses the panel."
        splitLayout={false}>
        <CatalogGroup>
          <CatalogItem
            name="Vertical"
            excerpt="The panel opens beneath the step content, inside the vertical rail.">
            <div className="max-w-md">
              <Stepper
                steps={collapsibleSteps}
                value={verticalCollapsible}
                onValueChange={setVerticalCollapsible}
                orientation="vertical"
                collapsible
              />
            </div>
          </CatalogItem>
          <CatalogItem
            name="Horizontal"
            excerpt="The panel opens below the full row so the step labels stay on one line.">
            <Stepper
              steps={collapsibleSteps.slice(0, 3)}
              value={horizontalCollapsible}
              onValueChange={setHorizontalCollapsible}
              collapsible
              showRail={false}
            />
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
