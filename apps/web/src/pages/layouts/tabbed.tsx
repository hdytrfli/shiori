import { ArrowLeft } from "lucide-react"
import * as React from "react"
import { Link } from "react-router-dom"

import { Button } from "@/components/controls/button"
import { Badge } from "@/components/display/badge"
import { ContentLayout } from "@/components/layout/content-layout"
import { InfoList, InfoListItem } from "@/components/layout/info-list"
import { List, ListItem } from "@/components/layout/list"
import { PageLayout } from "@/components/layout/page-layout"
import { ResponsiveTabs } from "@/components/navigation/responsive-tabs"
import { Section } from "@/components/surfaces/section"

const tabs = [
  { value: "workspace", label: "Workspace" },
  { value: "activity", label: "Activity" },
  { value: "access", label: "Access" },
]

const activity = [
  {
    title: "Avery updated Project Atlas",
    detail: "Changed the status to Active.",
    time: "2h ago",
  },
  {
    title: "Jordan added a label",
    detail: "Added Design to Website redesign.",
    time: "5h ago",
  },
  {
    title: "Riley archived a record",
    detail: "Billing migration moved to Archived.",
    time: "Yesterday",
  },
]

export function TabbedSectionsDemoPage() {
  const [tab, setTab] = React.useState("workspace")

  return (
    <PageLayout
      eyebrow="Layout demo"
      title="Tabbed sections."
      description="Use this when one page holds several related views. The tab rail sits in the page heading and only the active body renders below it."
      actions={
        <Button asChild variant="ghost">
          <Link to="/components/layout">
            <ArrowLeft />
            Back to layouts
          </Link>
        </Button>
      }
      tabs={
        <ResponsiveTabs items={tabs} value={tab} onChange={setTab} label="Layout demo sections" />
      }>
      <ContentLayout>
        {tab === "workspace" && (
          <Section title="Workspace" description="The identity and ownership of this workspace.">
            <InfoList layout="grid">
              <InfoListItem label="Name">Acme workspace</InfoListItem>
              <InfoListItem label="Owner">Avery Chen</InfoListItem>
              <InfoListItem label="Plan">Team</InfoListItem>
              <InfoListItem label="Created">Nov 12, 2026</InfoListItem>
            </InfoList>
          </Section>
        )}

        {tab === "activity" && (
          <Section
            title="Activity"
            description="Recent changes across the workspace, newest first.">
            <List divided>
              {activity.map((item) => {
                return (
                  <ListItem
                    key={item.title}
                    title={item.title}
                    description={item.detail}
                    trailing={<span className="text-xs text-ink-muted">{item.time}</span>}
                  />
                )
              })}
            </List>
          </Section>
        )}

        {tab === "access" && (
          <Section
            title="Access"
            description="Who can open the workspace and what they can change.">
            <List>
              <ListItem
                title="Avery Chen"
                description="avery@example.com"
                trailing={<Badge variant="success">Administrator</Badge>}
              />
              <ListItem
                title="Jordan Blake"
                description="jordan@example.com"
                trailing={<Badge variant="neutral">Editor</Badge>}
              />
              <ListItem
                title="Riley Park"
                description="riley@example.com"
                trailing={<Badge variant="neutral">Viewer</Badge>}
              />
            </List>
          </Section>
        )}
      </ContentLayout>
    </PageLayout>
  )
}
