import { Building2, CreditCard, Rocket, UserRound } from "lucide-react"
import * as React from "react"

import { Input } from "@/components/forms/input"
import { ContentLayout } from "@/components/layout/content-layout"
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

const collapsibleSteps: StepperStep[] = [
  {
    value: "profile",
    title: "Profile",
    description: "Who is this workspace for?",
    content: (
      <div className="space-y-3">
        <p className="text-xs leading-5 text-ink-muted">
          Start with the person who will own the workspace.
        </p>
        <Input defaultValue="Avery Chen" placeholder="Full name" />
      </div>
    ),
  },
  {
    value: "workspace",
    title: "Workspace",
    description: "Name the team and choose a default role.",
    content: (
      <div className="space-y-3">
        <p className="text-xs leading-5 text-ink-muted">
          This name appears in the sidebar and in invites.
        </p>
        <Input defaultValue="Shiori Studio" placeholder="Workspace name" />
      </div>
    ),
  },
  {
    value: "billing",
    title: "Billing",
    description: "Pick a plan and add a payment method.",
    content: (
      <p className="text-xs leading-5 text-ink-muted">
        You can change the plan at any time from settings.
      </p>
    ),
  },
  {
    value: "review",
    title: "Review",
    description: "Confirm the details and finish.",
    content: (
      <p className="text-xs leading-5 text-ink-muted">
        Everything is ready. Finish to open the workspace.
      </p>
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
        description="Steps move left to right. The current step carries the accent indicator and its completed connectors fill in behind it."
        splitLayout={false}>
        <Stepper steps={steps} value={horizontal} onValueChange={setHorizontal} />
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
        title="Icons"
        description="Icon indicators use the same 32px footprint as IconTile, with the completed check replacing the icon."
        splitLayout={false}>
        <Stepper steps={iconSteps} value={icons} onValueChange={setIcons} variant="icon" />
      </Section>

      <Section
        title="Tones"
        description="Completed and current indicators can use the status tone while upcoming steps stay muted."
        splitLayout={false}>
        <CatalogGroup>
          <CatalogItem
            name="Status tones"
            excerpt="Accent is the default; success and warning recolor the active indicators and completed connectors.">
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
            />
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
