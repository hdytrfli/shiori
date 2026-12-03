import { ChevronDown, ChevronRight } from "lucide-react"
import * as React from "react"
import { Link } from "react-router-dom"

import { Badge } from "@/components/display/badge"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { Textarea } from "@/components/forms/textarea"
import { Avatar } from "@/components/foundations/avatar"
import { TextLink } from "@/components/foundations/text-link"
import { Collapsible } from "@/components/layout/collapsible"
import { ContentLayout } from "@/components/layout/content-layout"
import { FormGrid } from "@/components/layout/form-grid"
import { InfoList, InfoListItem } from "@/components/layout/info-list"
import { List, ListItem } from "@/components/layout/list"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { Section } from "@/components/surfaces/section"
import { useSet } from "@/hooks/use-set"
import { cn } from "@/lib/format"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const faqItems = [
  {
    value: "invite",
    question: "How do I invite a teammate?",
    answer: "Open Settings, choose Members, and send an invite with the role they need.",
  },
  {
    value: "url",
    question: "Can I change the workspace URL?",
    answer: "Yes. The URL is editable from Workspace settings until the workspace is published.",
  },
  {
    value: "leave",
    question: "What happens when a member leaves?",
    answer:
      "Their access is removed immediately, while the records they created stay in the workspace.",
  },
]

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string
  answer: string
  open: boolean
  onToggle: () => void
}) {
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-3 text-left">
        <span className="text-sm font-medium text-ink">{question}</span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-ink-muted transition-transform",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
      <Collapsible open={open} contentClassName="pb-3">
        <p className="text-sm leading-6 text-ink-muted">{answer}</p>
      </Collapsible>
    </div>
  )
}

function FaqSingle() {
  const [openValue, setOpenValue] = React.useState<string | null>("invite")

  return (
    <div className="w-full divide-y divide-line">
      {faqItems.map((item) => {
        return (
          <FaqItem
            key={item.value}
            question={item.question}
            answer={item.answer}
            open={openValue === item.value}
            onToggle={() => {
              setOpenValue((current) => {
                return current === item.value ? null : item.value
              })
            }}
          />
        )
      })}
    </div>
  )
}

function FaqMulti() {
  const openItems = useSet<string>(["invite"])

  return (
    <div className="w-full divide-y divide-line">
      {faqItems.map((item) => {
        return (
          <FaqItem
            key={item.value}
            question={item.question}
            answer={item.answer}
            open={openItems.has(item.value)}
            onToggle={() => {
              openItems.toggle(item.value)
            }}
          />
        )
      })}
    </div>
  )
}

export function PageLayoutsPage() {
  return (
    <ContentLayout>
      <Section
        title="Page layouts"
        description="Full-page demos for each way to compose the layout primitives. Pick the pattern that matches how the content should be scanned.">
        <CatalogGroup>
          <CatalogItem
            name="Split sections"
            excerpt="A description column beside the content, with dividers between sections. Use for settings and configuration pages.">
            <TextLink asChild>
              <Link to="/layout-demos/split">Open demo</Link>
            </TextLink>
          </CatalogItem>
          <CatalogItem
            name="Stacked sections"
            excerpt="Full-width headings above their content, with dividers turned off. Use for dashboards and table pages.">
            <TextLink asChild>
              <Link to="/layout-demos/stacked">Open demo</Link>
            </TextLink>
          </CatalogItem>
          <CatalogItem
            name="Tabbed sections"
            excerpt="Page-level tabs with one body below. Use when related views share a page.">
            <TextLink asChild>
              <Link to="/layout-demos/tabbed">Open demo</Link>
            </TextLink>
          </CatalogItem>
        </CatalogGroup>
      </Section>
      <Section
        title="Form layout"
        description={
          'Use FormGrid for forms with two columns. Fields that need the full row, like textareas and option groups, use `span="full"`.'
        }>
        <CatalogGroup>
          <CatalogItem
            name="Form grid"
            excerpt="Two columns on small screens and up; long fields span the full row.">
            <FormGrid>
              <Field label="First name">
                <Input placeholder="Enter first name" />
              </Field>
              <Field label="Last name">
                <Input placeholder="Enter last name" />
              </Field>
              <Field label="Email" span="full">
                <Input type="email" placeholder="Enter email address" />
              </Field>
              <Field label="Notes">
                <Textarea placeholder="Enter a note" />
              </Field>
            </FormGrid>
          </CatalogItem>
        </CatalogGroup>
      </Section>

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

      <Section
        title="Lists"
        description="Vertical rows for people, activity, and records. Rows can carry a leading visual, supporting text, and trailing metadata or actions.">
        <CatalogGroup>
          <CatalogItem
            name="Basic list"
            excerpt="Divided rows with a title, supporting text, and a trailing value.">
            <List divided>
              <ListItem
                title="Project Atlas"
                description="Updated by Avery Chen"
                trailing={<span className="text-xs text-ink-muted">2h ago</span>}
              />
              <ListItem
                title="Website redesign"
                description="Assigned to Jordan Blake"
                trailing={<span className="text-xs text-ink-muted">5h ago</span>}
              />
              <ListItem
                title="Billing migration"
                description="Archived by Riley Park"
                trailing={<span className="text-xs text-ink-muted">Yesterday</span>}
              />
            </List>
          </CatalogItem>
          <CatalogItem
            name="With avatars"
            excerpt="A leading avatar or icon keeps identity aligned across rows.">
            <List>
              <ListItem
                leading={<Avatar name="Avery Chen" />}
                title="Avery Chen"
                description="avery@example.com"
                trailing={<Badge variant="success">Administrator</Badge>}
              />
              <ListItem
                leading={<Avatar name="Jordan Blake" />}
                title="Jordan Blake"
                description="jordan@example.com"
                trailing={<Badge variant="neutral">Editor</Badge>}
              />
            </List>
          </CatalogItem>
          <CatalogItem
            name="Interactive"
            excerpt="Pass onClick to make the whole row a button with hover feedback.">
            <List className="space-y-1">
              <ListItem
                leading={<Avatar name="Avery Chen" />}
                title="Avery Chen"
                description="avery@example.com"
                trailing={<ChevronRight className="text-ink-muted" />}
                onClick={() => {
                  return undefined
                }}
              />
            </List>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Collapsible"
        description="A controlled disclosure that animates its height and keeps closed content out of the tab order.">
        <CatalogGroup>
          <CatalogItem name="Single expand" excerpt="Opening one answer closes the others.">
            <FaqSingle />
          </CatalogItem>
          <CatalogItem name="Multiple expand" excerpt="Each answer opens independently.">
            <FaqMulti />
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
