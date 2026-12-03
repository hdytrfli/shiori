import { Activity, ArrowLeft, FileText, Users } from "lucide-react"
import * as React from "react"
import { Link } from "react-router-dom"

import { StatTile } from "@/components/charts/stat-tile"
import { Button } from "@/components/controls/button"
import { Badge } from "@/components/display/badge"
import { TextLink } from "@/components/foundations/text-link"
import { ContentLayout } from "@/components/layout/content-layout"
import { PageLayout } from "@/components/layout/page-layout"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { Section } from "@/components/surfaces/section"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/tables/table"

const recentRows = [
  { name: "Project Atlas", owner: "Avery Chen", status: "Active", variant: "success" as const },
  {
    name: "Website redesign",
    owner: "Jordan Blake",
    status: "Pending",
    variant: "warning" as const,
  },
  {
    name: "Billing migration",
    owner: "Riley Park",
    status: "Archived",
    variant: "neutral" as const,
  },
]

export function StackedSectionsDemoPage() {
  return (
    <PageLayout
      eyebrow="Layout demo"
      title="Stacked sections."
      description="Use this for dashboards and table pages where the content needs the full width. Headings sit above their content, and dividers are turned off."
      actions={
        <Button asChild variant="ghost">
          <Link to="/components/layout">
            <ArrowLeft />
            Back to layouts
          </Link>
        </Button>
      }>
      <ContentLayout divided={false}>
        <Section
          splitLayout={false}
          title="Health"
          description="Compact metrics for the whole workspace.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatTile
              label="Active records"
              value="1,284"
              delta="+42"
              tone="positive"
              icon={FileText}
              footer="Compared with last month"
            />
            <StatTile
              label="People"
              value="86"
              delta="+4"
              tone="positive"
              icon={Users}
              footer="Active this month"
            />
            <StatTile
              label="Open tasks"
              value="12"
              delta="-3"
              tone="negative"
              icon={Activity}
              footer="Needs review this week"
            />
          </div>
        </Section>

        <Section
          splitLayout={false}
          title="Recent activity"
          description="Full-width content sits comfortably below the metrics.">
          <Card>
            <CardBody className="p-0">
              <Table className="border-b-0">
                <TableHead>
                  <TableRow className="border-b border-line">
                    <TableHeaderCell>Name</TableHeaderCell>
                    <TableHeaderCell>Owner</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentRows.map((row) => {
                    return (
                      <TableRow key={row.name}>
                        <TableCell className="font-medium text-ink">{row.name}</TableCell>
                        <TableCell>{row.owner}</TableCell>
                        <TableCell>
                          <Badge variant={row.variant} type="dot">
                            {row.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardBody>
            <CardFooter className="flex items-center justify-between text-xs text-ink-muted">
              <span>{recentRows.length} records</span>
              <TextLink href="#">View all</TextLink>
            </CardFooter>
          </Card>
        </Section>
      </ContentLayout>
    </PageLayout>
  )
}
