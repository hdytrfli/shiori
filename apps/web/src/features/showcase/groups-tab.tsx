import { Bold, Copy, Italic, Link2, Search, Settings2, Underline } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { GroupWrapper } from "@/components/controls/group-wrapper"
import { DropdownSelect } from "@/components/forms/dropdown-select"
import { Input } from "@/components/forms/input"
import { ContentLayout } from "@/components/layout/content-layout"
import { Section } from "@/components/surfaces/section"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const roleOptions = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
]

const viewOptions = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
]

export function GroupsTab() {
  const [view, setView] = React.useState("week")
  const [role, setRole] = React.useState("editor")

  return (
    <ContentLayout>
      <Section
        title="Button groups"
        description="Attached actions keep their own border and surface. The group only collapses the shared edge and the inner radii.">
        <CatalogGroup>
          <CatalogItem
            name="Segmented"
            excerpt="A single choice from a short set. The selected item keeps its own surface.">
            <GroupWrapper>
              {viewOptions.map((option) => {
                return (
                  <Button
                    key={option.value}
                    variant={view === option.value ? "primary" : "secondary"}
                    onClick={() => {
                      setView(option.value)
                    }}>
                    {option.label}
                  </Button>
                )
              })}
            </GroupWrapper>
          </CatalogItem>

          <CatalogItem
            name="Icon toolbar"
            excerpt="Compact icon actions stay square and keep their own tooltips.">
            <GroupWrapper>
              <Button variant="secondary" shape="icon" tooltip="Bold">
                <Bold />
              </Button>
              <Button variant="secondary" shape="icon" tooltip="Italic">
                <Italic />
              </Button>
              <Button variant="secondary" shape="icon" tooltip="Underline">
                <Underline />
              </Button>
              <Button variant="secondary" shape="icon" tooltip="Copy link">
                <Link2 />
              </Button>
            </GroupWrapper>
          </CatalogItem>

          <CatalogItem
            name="Small"
            excerpt="Small actions keep the same group treatment at a 32px height.">
            <GroupWrapper>
              <Button variant="secondary" size="sm">
                Previous
              </Button>
              <Button variant="secondary" size="sm">
                Today
              </Button>
              <Button variant="secondary" size="sm">
                Next
              </Button>
            </GroupWrapper>
          </CatalogItem>

          <CatalogItem
            name="Links"
            excerpt="Actions that navigate can render as anchors without changing the group.">
            <GroupWrapper>
              <Button variant="secondary" asChild>
                <a href="#groups-overview">Overview</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="#groups-activity">Activity</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="#groups-settings">Settings</a>
              </Button>
            </GroupWrapper>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Field groups"
        description="Fields and their actions form one control. Each field keeps its own focus border; the group only joins the edges.">
        <CatalogGroup>
          <CatalogItem
            name="Field with action"
            excerpt="A search field with its submit action attached to the right edge.">
            <GroupWrapper className="w-full">
              <Input className="min-w-0 flex-1" placeholder="Search records" />
              <Button variant="secondary">
                <Search />
                Search
              </Button>
            </GroupWrapper>
          </CatalogItem>

          <CatalogItem
            name="Prefix and suffix"
            excerpt="Static text can bracket a field without adding extra borders.">
            <GroupWrapper className="w-full">
              <span className="flex h-10 items-center border border-line bg-surface-muted px-3 text-sm text-ink-muted">
                https://
              </span>
              <Input className="min-w-0 flex-1" placeholder="shiori.app" />
              <span className="flex h-10 items-center border border-line bg-surface-muted px-3 text-sm text-ink-muted">
                .com
              </span>
            </GroupWrapper>
          </CatalogItem>

          <CatalogItem
            name="Field with icon actions"
            excerpt="Several icon actions can share the same field edge.">
            <GroupWrapper className="w-full">
              <Input className="min-w-0 flex-1" placeholder="Project URL" />
              <Button variant="secondary" shape="icon" tooltip="Copy link">
                <Copy />
              </Button>
              <Button variant="secondary" shape="icon" tooltip="Open settings">
                <Settings2 />
              </Button>
            </GroupWrapper>
          </CatalogItem>

          <CatalogItem
            name="Select with action"
            excerpt="A select trigger and a submit action keep their padding inside one border.">
            <GroupWrapper className="w-full">
              <DropdownSelect
                value={role}
                onChange={setRole}
                options={roleOptions}
                className="min-w-0 flex-1"
              />
              <Button variant="secondary">Apply</Button>
            </GroupWrapper>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="States"
        description="Validation and disabled states come from the controls themselves, so the joined edge stays honest.">
        <CatalogGroup>
          <CatalogItem
            name="Invalid"
            excerpt="The whole group turns destructive while the field keeps its own error state.">
            <div>
              <GroupWrapper className="w-full" invalid>
                <Input hasError className="min-w-0 flex-1" placeholder="Search records" />
                <Button variant="secondary">Search</Button>
              </GroupWrapper>
              <p className="mt-2 text-xs text-rose-600">Enter a search term to continue.</p>
            </div>
          </CatalogItem>

          <CatalogItem
            name="Disabled"
            excerpt="Disabled fields and actions keep the group edge intact.">
            <GroupWrapper className="w-full">
              <Input disabled defaultValue="Connected to Stripe" className="min-w-0 flex-1" />
              <Button variant="secondary" disabled>
                Sync
              </Button>
            </GroupWrapper>
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
