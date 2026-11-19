import { MoreHorizontal } from "lucide-react"
import * as React from "react"

import { Badge, Button, Card, CardBody, CardFooter, Heading } from "@/components"
import { ContentLayout } from "@/components/layout/content-layout"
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
import { DataTableDemo } from "@/features/showcase/data-table-demo"

const sampleRows = [
  {
    title: "The Left Hand of Darkness",
    author: "Ursula K. Le Guin",
    status: "Active",
    variant: "success" as const,
  },
  { title: "Piranesi", author: "Susanna Clarke", status: "Pending", variant: "warning" as const },
  {
    title: "The Dispossessed",
    author: "Ursula K. Le Guin",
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
          <TableHeaderCell>Title</TableHeaderCell>
          <TableHeaderCell>Author</TableHeaderCell>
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
          <TableRow key={row.title}>
            <TableCell className="font-medium text-ink">{row.title}</TableCell>
            <TableCell>{row.author}</TableCell>
            <TableCell>
              <Badge variant={row.variant} type="dot">
                {row.status}
              </Badge>
            </TableCell>
            {actions && (
              <TableCell size="icon">
                <Button variant="ghost" shape="icon" size="sm" tooltip={"Actions for " + row.title}>
                  <MoreHorizontal className="size-4" />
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
          description="Default rows are 40px tall and small rows are 32px. Icon cells stay square at 40×40 so action columns never shift."
          splitLayout={false}>
          <div className="space-y-8">
            <div>
              <Heading size="sub" title="Default" excerpt="Standard 40px rows for most tables." />
              <TableSample />
            </div>
            <div>
              <Heading
                size="sub"
                title="Small"
                excerpt="32px rows for dense views and long lists."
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
          title="Table in a card"
          description="Wraps the same rows in a card so the footer can hold context or actions. The table drops its own bottom border so the card footer owns the divider."
          splitLayout={false}>
          <Card>
            <CardBody className="p-0">
              <Table className="border-b-0">
                <TableHead>
                  <TableRow className="border-b border-line">
                    <TableHeaderCell>Title</TableHeaderCell>
                    <TableHeaderCell>Author</TableHeaderCell>
                    <TableHeaderCell>Status</TableHeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sampleRows.map((row) => (
                    <TableRow key={row.title}>
                      <TableCell className="font-medium text-ink">{row.title}</TableCell>
                      <TableCell>{row.author}</TableCell>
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
              <Button variant="ghost" size="sm">
                View all
              </Button>
            </CardFooter>
          </Card>
        </Section>

        <Section
          title="Data table"
          description="Search, filters, sorting, selection, and pagination on the shared table shell. This is the same component used by the books and activity log pages."
          splitLayout={false}>
          <DataTableDemo />
        </Section>
      </ContentLayout>
    </div>
  )
}
