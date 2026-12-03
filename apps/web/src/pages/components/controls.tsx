import { ChevronLeft, ChevronRight, MoreHorizontal, Plus } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { GroupWrapper } from "@/components/controls/group-wrapper"
import { Rating, RatingInput } from "@/components/controls/rating"
import { ContentLayout } from "@/components/layout/content-layout"
import { Section } from "@/components/surfaces/section"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

export function ControlsPage() {
  const [rating, setRating] = React.useState(4)

  return (
    <ContentLayout>
      <Section
        title="Buttons"
        description="Actions carry weight. The variant should match how important the action is and how destructive it can be.">
        <CatalogGroup>
          <CatalogItem name="Primary" excerpt="The main action on a page or in a form.">
            <Button>Primary action</Button>
          </CatalogItem>
          <CatalogItem name="Secondary" excerpt="A supporting action next to a primary one.">
            <Button variant="secondary">Secondary action</Button>
          </CatalogItem>
          <CatalogItem name="Light" excerpt="A quiet action on muted or busy surfaces.">
            <Button variant="light">Light action</Button>
          </CatalogItem>
          <CatalogItem name="Ghost" excerpt="An inline action with no visible surface.">
            <Button variant="ghost">Ghost action</Button>
          </CatalogItem>
          <CatalogItem name="Danger" excerpt="A destructive action that asks for confirmation.">
            <Button variant="danger">Delete record</Button>
          </CatalogItem>
          <CatalogItem
            name="Disabled"
            excerpt="Disabled actions keep their shape; icon-only buttons still show their tooltip.">
            <div className="flex flex-wrap items-center gap-2">
              <Button disabled>Primary disabled</Button>
              <Button variant="secondary" disabled>
                Secondary disabled
              </Button>
              <Button variant="ghost" shape="icon" tooltip="More actions" disabled>
                <MoreHorizontal />
              </Button>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Sizes"
            excerpt="Default, compact, and inline controls for dense surfaces.">
            <div className="flex flex-wrap items-center gap-2">
              <Button>Default size</Button>
              <Button size="sm">Small size</Button>
              <Button size="xs">Extra small</Button>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Button group"
            excerpt="Combine regular or icon buttons into one segmented control; both share the same height.">
            <div className="flex flex-wrap items-center gap-3">
              <GroupWrapper>
                <Button variant="secondary">Day</Button>
                <Button variant="secondary">Week</Button>
                <Button variant="secondary">Month</Button>
              </GroupWrapper>
              <GroupWrapper>
                <Button
                  variant="secondary"
                  shape="icon"
                  tooltip="Previous month"
                  aria-label="Previous month">
                  <ChevronLeft />
                </Button>
                <Button
                  variant="secondary"
                  shape="icon"
                  tooltip="Next month"
                  aria-label="Next month">
                  <ChevronRight />
                </Button>
              </GroupWrapper>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Icon buttons"
            excerpt="40px and 32px icon-only actions; both show their tooltip on hover.">
            <div className="flex items-center gap-2">
              <Button variant="secondary" shape="icon" tooltip="More actions">
                <MoreHorizontal />
              </Button>
              <Button variant="secondary" shape="icon" size="sm" tooltip="More actions">
                <MoreHorizontal />
              </Button>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Loading"
            excerpt="Keeps a light surface and swaps the label for progress.">
            <Button isLoading>Loading</Button>
          </CatalogItem>
          <CatalogItem
            name="Link composition"
            excerpt="Renders as an anchor when the action navigates.">
            <Button asChild>
              <a href="#components">
                <Plus /> Open workspace
              </a>
            </Button>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Ratings"
        description="Use the display rating for read-only summaries and the input for forms.">
        <CatalogGroup>
          <CatalogItem
            name="Display"
            excerpt="Filled stars for the current value and muted stars for the rest.">
            <Rating value={4} />
          </CatalogItem>
          <CatalogItem
            name="Input"
            excerpt="Click a star to set the value; click the same star to clear it.">
            <RatingInput value={rating} onChange={setRating} />
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
