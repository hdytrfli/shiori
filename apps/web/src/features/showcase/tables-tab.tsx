import { MoreHorizontal } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Badge } from "@/components/display/badge"
import { Heading } from "@/components/foundations/heading"
import { TextLink } from "@/components/foundations/text-link"
import { ContentLayout } from "@/components/layout/content-layout"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { Section } from "@/components/surfaces/section"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
  type TableSize,
} from "@/components/tables/table"
import { TableSkeleton } from "@/components/tables/table-skeleton"
import { DataTableDemo } from "@/features/showcase/data-table-demo"

const sampleRows = [
  {
    name: "Website redesign",
    owner: "Avery Chen",
    status: "Active",
    variant: "success" as const,
  },
  {
    name: "Mobile onboarding",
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

function TableSample({
  size = "default",
  actions = false,
}: {
  size?: TableSize
  actions?: boolean
}) {
  return (
    <Table size={size}>
      <TableHead>
        <TableRow className="border-b border-line">
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Owner</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
          {actions && (
            <TableHeaderCell size="icon">
              <span className="sr-only">Actions</span>
            </TableHeaderCell>
          )}
        </TableRow>
      </TableHead>
      <TableBody>
        {sampleRows.map((row) => (
          <TableRow key={row.name}>
            <TableCell className="font-medium text-ink">{row.name}</TableCell>
            <TableCell>{row.owner}</TableCell>
            <TableCell>
              <Badge variant={row.variant} type="dot">
                {row.status}
              </Badge>
            </TableCell>
            {actions && (
              <TableCell size="icon">
                <Button variant="ghost" shape="icon" size="sm" tooltip={"Actions for " + row.name}>
                  <MoreHorizontal />
                </Button>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function TablesTab() {
  return (
    <div>
      <ContentLayout>
        <Section
          title="Table sizes"
          description="Default rows are 48px tall and small rows are 40px. Icon cells stay square at 40×40 so action columns never shift."
          splitLayout={false}>
          <div className="space-y-8">
            <div>
              <Heading size="sub" title="Default" excerpt="Standard 48px rows for most tables." />
              <TableSample />
            </div>
            <div>
              <Heading
                size="sub"
                title="Small"
                excerpt="40px rows for dense views and long lists."
              />
              <TableSample size="small" />
            </div>
            <div>
              <Heading size="sub" title="Icon" excerpt="40×40 action cells that stay square." />
              <TableSample actions />
            </div>
          </div>
        </Section>

        <Section
          title="Loading"
          description="Skeleton rows keep the table height while data loads. They inherit the row size from the table."
          splitLayout={false}>
          <div className="space-y-8">
            <div>
              <Heading
                size="sub"
                title="Default"
                excerpt="48px skeleton rows for the default table."
              />
              <Table>
                <TableHead>
                  <TableRow className="border-b border-line">
                    <TableHeaderCell>Name</TableHeaderCell>
                    <TableHeaderCell>Owner</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableSkeleton columns={3} rows={4} />
                </TableBody>
              </Table>
            </div>
            <div>
              <Heading size="sub" title="Small" excerpt="40px skeleton rows for dense tables." />
              <Table size="small">
                <TableHead>
                  <TableRow className="border-b border-line">
                    <TableHeaderCell>Name</TableHeaderCell>
                    <TableHeaderCell>Owner</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableSkeleton columns={3} rows={4} />
                </TableBody>
              </Table>
            </div>
          </div>
        </Section>

        <Section
          title="Table in a card"
          description="Wraps the same rows in a card so the footer can hold context or actions. The table drops its own bottom border so the card footer owns the divider."
          splitLayout={false}>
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
                  {sampleRows.map((row) => (
                    <TableRow key={row.name}>
                      <TableCell className="font-medium text-ink">{row.name}</TableCell>
                      <TableCell>{row.owner}</TableCell>
                      <TableCell>
                        <Badge variant={row.variant} type="dot">
                          {row.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardBody>
            <CardFooter className="flex items-center justify-between text-xs text-ink-muted">
              <span>{sampleRows.length} records</span>
              <TextLink href="#">View all</TextLink>
            </CardFooter>
          </Card>
        </Section>

        <Section
          title="Data table"
          description="Search, filters, sorting, selection, and pagination on the shared table shell. Use it for any list that needs search, sorting, and selection."
          splitLayout={false}>
          <DataTableDemo />
        </Section>
      </ContentLayout>
    </div>
  )
}
