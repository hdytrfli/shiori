import { ArrowLeft } from "lucide-react"
import * as React from "react"
import { Link } from "react-router-dom"

import { Button } from "@/components/controls/button"
import { Badge } from "@/components/display/badge"
import { ContentLayout } from "@/components/layout/content-layout"
import { InfoList, InfoListItem } from "@/components/layout/info-list"
import { PageLayout } from "@/components/layout/page-layout"
import { Section } from "@/components/surfaces/section"

export function SplitSectionsDemoPage() {
  return (
    <PageLayout
      eyebrow="Layout demo"
      title="Split sections."
      description="Use this when each block needs a short explanation beside its content, like a settings page. The description column keeps the page scannable, and dividers separate the blocks."
      actions={
        <Button asChild variant="ghost">
          <Link to="/components/layout">
            <ArrowLeft />
            Back to layouts
          </Link>
        </Button>
      }>
      <ContentLayout>
        <Section title="Workspace" description="The identity and ownership of this workspace.">
          <InfoList layout="grid">
            <InfoListItem label="Name">Acme workspace</InfoListItem>
            <InfoListItem label="Owner">Avery Chen</InfoListItem>
            <InfoListItem label="Plan">Team</InfoListItem>
            <InfoListItem label="Created">Nov 12, 2026</InfoListItem>
          </InfoList>
        </Section>

        <Section
          title="Defaults"
          description="Values applied whenever someone creates a new record.">
          <InfoList layout="grid">
            <InfoListItem label="Visibility">Private</InfoListItem>
            <InfoListItem label="Language">English</InfoListItem>
            <InfoListItem label="Time zone">Pacific Time</InfoListItem>
            <InfoListItem label="Week starts">Monday</InfoListItem>
          </InfoList>
        </Section>

        <Section
          title="Access"
          description="Who can open the workspace and what they are allowed to change.">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-sm font-medium text-ink">Administrator access</p>
              <p className="mt-1 text-xs text-ink-muted">
                Administrators can manage members, billing, and every workspace setting.
              </p>
            </div>
            <Badge variant="success">Enabled</Badge>
          </div>
        </Section>
      </ContentLayout>
    </PageLayout>
  )
}
