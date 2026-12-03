import { FileQuestion, Inbox, ShieldX } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { TextLink } from "@/components/foundations/text-link"
import { ContentLayout } from "@/components/layout/content-layout"
import { Alert } from "@/components/surfaces/alert"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { EmptyState } from "@/components/surfaces/empty-state"
import { ErrorState } from "@/components/surfaces/error-state"
import { LoadingState } from "@/components/surfaces/loading-state"
import { Section } from "@/components/surfaces/section"
import { StateMessage } from "@/components/surfaces/state-message"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

export function SurfacesPage() {
  return (
    <ContentLayout>
      <Section
        title="Cards"
        description="Cards are a last resort, not the default container. Prefer spacing, dividers, and headings for hierarchy.">
        <CatalogGroup>
          <CatalogItem
            name="When to use"
            excerpt="Build hierarchy with spacing before reaching for a card.">
            <ul className="space-y-2 text-sm leading-6 text-ink-muted">
              <li>Group related content with spacing and dividers first.</li>
              <li>Use a card only when the block needs a distinct surface.</li>
              <li>Every card closes with a footer.</li>
            </ul>
          </CatalogItem>
          <CatalogItem
            name="Card"
            excerpt="The standard card surface. Every card closes with a footer.">
            <Card>
              <CardBody>
                <h3 className="font-medium text-ink">Summary</h3>
                <p className="mt-1 text-sm leading-6 text-ink-muted">
                  The body carries the main content and the footer keeps structure at the edge.
                </p>
              </CardBody>
              <CardFooter className="flex items-center justify-between text-xs text-ink-muted">
                <span>Updated today</span>
                <TextLink href="#">Review</TextLink>
              </CardFooter>
            </Card>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Alerts"
        description="Alerts stay in the content flow. Each tone keeps a semantic footer strip for the status label.">
        <CatalogGroup>
          <CatalogItem name="Notice" excerpt="Neutral context or a non-blocking note.">
            <Alert tone="neutral" title="Heads up">
              A neutral message card with a footer.
            </Alert>
          </CatalogItem>
          <CatalogItem name="Success" excerpt="Confirms that an action completed.">
            <Alert tone="success" title="Saved">
              The record was stored successfully.
            </Alert>
          </CatalogItem>
          <CatalogItem name="Warning" excerpt="Signals a change that may affect other records.">
            <Alert tone="warning" title="Review required">
              This action may affect other records.
            </Alert>
          </CatalogItem>
          <CatalogItem name="Error" excerpt="Explains a failed request or blocked action.">
            <Alert tone="error" title="Could not save">
              The request could not be completed.
            </Alert>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="States"
        description="Reusable messages for empty, loading, error, and access states.">
        <CatalogGroup>
          <CatalogItem name="Empty" excerpt="No data yet, with a clear next action.">
            <EmptyState
              icon={Inbox}
              title="No records yet"
              description="Create the first record to get started."
            />
          </CatalogItem>
          <CatalogItem
            name="Loading"
            excerpt="A block waiting on a request, without a skeleton placeholder.">
            <LoadingState
              title="Loading records"
              description="Fetching the latest data. This usually takes a moment."
            />
          </CatalogItem>
          <CatalogItem name="Error" excerpt="A failed request with a recovery action.">
            <ErrorState
              description="The data could not be loaded. Check your connection and try again."
              action={<Button variant="secondary">Retry</Button>}
            />
          </CatalogItem>
          <CatalogItem name="Not found" excerpt="The requested page does not exist.">
            <StateMessage
              icon={FileQuestion}
              title="Page not found"
              description="The page you are looking for does not exist or has moved."
              actions={<Button variant="secondary">Go back</Button>}
            />
          </CatalogItem>
          <CatalogItem name="Forbidden" excerpt="The account lacks permission for this view.">
            <StateMessage
              icon={ShieldX}
              tone="warning"
              title="Access required"
              description="Your account does not have permission to view this page."
            />
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
