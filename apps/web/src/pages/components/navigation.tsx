import { Bolt, BookOpen, Folder, Home, Tag, Users } from "lucide-react"
import * as React from "react"

import { Breadcrumbs, Card, CardBody, CardFooter } from "@/components"
import { ContentLayout } from "@/components/layout/content-layout"
import { PillTabs } from "@/components/navigation/pill-tabs"
import { ResponsiveTabs } from "@/components/navigation/responsive-tabs"
import { TabNavigation, TabNavigationLink } from "@/components/navigation/tab-navigation"
import { TreeMenu, TreeMenuItem } from "@/components/navigation/tree-menu"
import { Section } from "@/components/surfaces/section"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const iconTabItems = [
  { value: "documents", label: "Documents", icon: <BookOpen className="size-4" /> },
  { value: "people", label: "People", icon: <Users className="size-4" /> },
  { value: "settings", label: "Settings", icon: <Bolt className="size-4" /> },
]

const overflowTabItems = [
  { value: "overview", label: "Overview" },
  { value: "activity", label: "Activity" },
  { value: "people", label: "People" },
  { value: "reports", label: "Reports" },
  { value: "settings", label: "Settings" },
  { value: "logs", label: "Logs" },
]

const cardTabItems = [
  { value: "overview", label: "Overview" },
  { value: "activity", label: "Activity" },
  { value: "settings", label: "Settings" },
]

function TabsCard() {
  const [tab, setTab] = React.useState("overview")
  const current = cardTabItems.find((item) => {
    return item.value === tab
  })

  return (
    <Card>
      <CardBody className="p-0">
        <ResponsiveTabs items={cardTabItems} value={tab} onChange={setTab} label="Card tabs" />
        <div className="p-4">
          <div className="text-sm font-medium text-ink">{current?.label}</div>
          <p className="mt-1 text-xs text-ink-muted">Content switches when the tab changes.</p>
        </div>
      </CardBody>
      <CardFooter className="text-xs text-ink-muted">Card footer</CardFooter>
    </Card>
  )
}

export function NavigationPage() {
  const [pillTab, setPillTab] = React.useState("overview")
  const [pillIconTab, setPillIconTab] = React.useState("documents")
  const [pillOverflowTab, setPillOverflowTab] = React.useState("overview")
  const [iconTab, setIconTab] = React.useState("documents")
  const [overflowTab, setOverflowTab] = React.useState("overview")

  return (
    <ContentLayout>
      <Section
        title="Tabs"
        description="Underline tabs switch views inside a page and keep the active section obvious.">
        <CatalogGroup>
          <CatalogItem
            name="Tab navigation"
            excerpt="A bordered strip with an active underline and hover feedback.">
            <TabNavigation aria-label="Component tabs">
              <TabNavigationLink active>Overview</TabNavigationLink>
              <TabNavigationLink>Activity</TabNavigationLink>
              <TabNavigationLink>Settings</TabNavigationLink>
            </TabNavigation>
          </CatalogItem>
          <CatalogItem name="Tabs with icons" excerpt="Pair a small icon with each tab label.">
            <ResponsiveTabs
              items={iconTabItems}
              value={iconTab}
              onChange={setIconTab}
              label="Icon tabs"
            />
          </CatalogItem>
          <CatalogItem
            name="Tabs with overflow"
            excerpt="Keep three tabs visible; the remaining tabs open from the ellipsis menu.">
            <ResponsiveTabs
              items={overflowTabItems}
              value={overflowTab}
              onChange={setOverflowTab}
              label="Overflow tabs"
            />
          </CatalogItem>
          <CatalogItem
            name="Tabs in a card"
            excerpt="Tabs sit above the card content with the rail dividing both.">
            <TabsCard />
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Pill tabs"
        description="Segmented tabs for compact, mutually exclusive views.">
        <CatalogGroup>
          <CatalogItem name="Pill tabs" excerpt="A segmented control with an animated active pill.">
            <PillTabs
              items={cardTabItems}
              value={pillTab}
              onChange={setPillTab}
              label="Pill tabs"
            />
          </CatalogItem>
          <CatalogItem
            name="Pill tabs with icons"
            excerpt="Pair a small icon with each pill label.">
            <PillTabs
              items={iconTabItems}
              value={pillIconTab}
              onChange={setPillIconTab}
              label="Pill tabs with icons"
            />
          </CatalogItem>
          <CatalogItem
            name="Pill tabs with overflow"
            excerpt="Keep three pills visible; the remaining pills open from the ellipsis menu.">
            <PillTabs
              items={overflowTabItems}
              value={pillOverflowTab}
              onChange={setPillOverflowTab}
              label="Pill tabs with overflow"
            />
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Breadcrumbs"
        description="Show where the current page sits in the hierarchy. The root, previous page, and current page stay visible; deeper trails collapse the middle.">
        <CatalogGroup>
          <CatalogItem
            name="Default"
            excerpt="Root, parent, and current page with the default chevron separator.">
            <Breadcrumbs
              items={[
                { label: "Home", href: "#" },
                { label: "Projects", href: "#" },
                { label: "Project Atlas" },
              ]}
            />
          </CatalogItem>
          <CatalogItem name="With icons" excerpt="A leading icon makes each level easier to scan.">
            <Breadcrumbs
              items={[
                { label: "Home", href: "#", icon: <Home className="size-3.5" /> },
                { label: "Projects", href: "#", icon: <Folder className="size-3.5" /> },
                { label: "Project Atlas" },
              ]}
            />
          </CatalogItem>
          <CatalogItem
            name="Text separator"
            excerpt="Any node can be a separator, including a simple character.">
            <Breadcrumbs
              separator={<span className="text-ink-muted">/</span>}
              items={[
                { label: "Home", href: "#" },
                { label: "Projects", href: "#" },
                { label: "Project Atlas" },
              ]}
            />
          </CatalogItem>
          <CatalogItem
            name="Collapsed"
            excerpt="Trails longer than four items keep the root, previous page, and current page; the middle becomes an ellipsis.">
            <Breadcrumbs
              items={[
                { label: "Home", href: "#" },
                { label: "Workspace", href: "#" },
                { label: "Projects", href: "#" },
                { label: "Design", href: "#" },
                { label: "Reviews", href: "#" },
                { label: "Project Atlas" },
              ]}
            />
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Trees"
        description="Collapsible navigation for nested sections. Every example composes the same tree primitives.">
        <CatalogGroup>
          <CatalogItem
            name="Basic tree"
            excerpt="Parents expand in place; leaves stay as plain rows.">
            <div className="w-full max-w-64">
              <TreeMenu aria-label="Workspace tree" defaultOpen={["workspace"]}>
                <TreeMenuItem value="workspace" label="Workspace">
                  <TreeMenuItem value="documents" label="Documents" />
                  <TreeMenuItem value="templates" label="Templates" />
                  <TreeMenuItem value="tags" label="Tags" />
                </TreeMenuItem>
                <TreeMenuItem value="people" label="People" />
                <TreeMenuItem value="settings" label="Settings" />
              </TreeMenu>
            </div>
          </CatalogItem>
          <CatalogItem name="With icons" excerpt="A leading icon makes each branch easier to scan.">
            <div className="w-full max-w-64">
              <TreeMenu aria-label="Icon tree" defaultOpen={["workspace"]}>
                <TreeMenuItem
                  value="workspace"
                  label="Workspace"
                  icon={<BookOpen className="size-4" />}>
                  <TreeMenuItem value="documents" label="Documents" />
                  <TreeMenuItem value="templates" label="Templates" />
                </TreeMenuItem>
                <TreeMenuItem value="people" label="People" icon={<Users className="size-4" />} />
                <TreeMenuItem
                  value="settings"
                  label="Settings"
                  icon={<Bolt className="size-4" />}
                />
              </TreeMenu>
            </div>
          </CatalogItem>
          <CatalogItem
            name="With badge counts"
            excerpt="Counts sit at the end of a row and follow the same badge component.">
            <div className="w-full max-w-64">
              <TreeMenu aria-label="Badge tree" defaultOpen={["workspace"]}>
                <TreeMenuItem
                  value="workspace"
                  label="Workspace"
                  icon={<BookOpen className="size-4" />}
                  badge={24}>
                  <TreeMenuItem value="documents" label="Documents" badge={24} />
                  <TreeMenuItem value="templates" label="Templates" badge={8} />
                  <TreeMenuItem value="tags" label="Tags" badge={12} />
                </TreeMenuItem>
                <TreeMenuItem
                  value="people"
                  label="People"
                  icon={<Users className="size-4" />}
                  badge={5}
                />
                <TreeMenuItem
                  value="review"
                  label="Needs review"
                  icon={<Tag className="size-4" />}
                  badge={3}
                />
              </TreeMenu>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Default open"
            excerpt="Open nested branches before the user interacts.">
            <div className="w-full max-w-64">
              <TreeMenu aria-label="Default open tree" defaultOpen={["workspace", "projects"]}>
                <TreeMenuItem
                  value="workspace"
                  label="Workspace"
                  icon={<BookOpen className="size-4" />}>
                  <TreeMenuItem value="fiction" label="Fiction">
                    <TreeMenuItem value="fantasy" label="Fantasy" />
                    <TreeMenuItem value="science-fiction" label="Science fiction" />
                  </TreeMenuItem>
                  <TreeMenuItem value="non-fiction" label="Non-fiction" />
                </TreeMenuItem>
                <TreeMenuItem value="people" label="People" icon={<Users className="size-4" />} />
              </TreeMenu>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Multiple open"
            excerpt="Any number of branches stay open at the same time.">
            <div className="w-full max-w-64">
              <TreeMenu aria-label="Multiple open tree" defaultOpen={["workspace", "projects"]}>
                <TreeMenuItem value="workspace" label="Workspace">
                  <TreeMenuItem value="documents" label="Documents" />
                  <TreeMenuItem value="templates" label="Templates" />
                </TreeMenuItem>
                <TreeMenuItem value="fiction" label="Fiction">
                  <TreeMenuItem value="fantasy" label="Fantasy" />
                  <TreeMenuItem value="mystery" label="Mystery" />
                </TreeMenuItem>
                <TreeMenuItem value="settings" label="Settings" />
              </TreeMenu>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Single open"
            excerpt="Opening a branch closes the previous one, like an accordion.">
            <div className="w-full max-w-64">
              <TreeMenu aria-label="Single open tree" type="single" defaultOpen={["workspace"]}>
                <TreeMenuItem value="workspace" label="Workspace">
                  <TreeMenuItem value="documents" label="Documents" />
                  <TreeMenuItem value="templates" label="Templates" />
                </TreeMenuItem>
                <TreeMenuItem value="people" label="People">
                  <TreeMenuItem value="active" label="Active" />
                  <TreeMenuItem value="invited" label="Invited" />
                </TreeMenuItem>
                <TreeMenuItem value="settings" label="Settings">
                  <TreeMenuItem value="profile" label="Profile" />
                  <TreeMenuItem value="shortcuts" label="Shortcuts" />
                </TreeMenuItem>
              </TreeMenu>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Combined"
            excerpt="Icons, counts, nested levels, and an active row together.">
            <div className="w-full max-w-64">
              <TreeMenu
                aria-label="Combined tree"
                activeValue="templates"
                defaultOpen={["workspace", "projects"]}>
                <TreeMenuItem
                  value="workspace"
                  label="Workspace"
                  icon={<BookOpen className="size-4" />}
                  badge={24}>
                  <TreeMenuItem value="documents" label="Documents" badge={24} />
                  <TreeMenuItem value="templates" label="Templates" badge={8} />
                  <TreeMenuItem value="projects" label="Projects" badge={6}>
                    <TreeMenuItem value="design" label="Design" badge={3} />
                    <TreeMenuItem value="engineering" label="Engineering" badge={3} />
                  </TreeMenuItem>
                </TreeMenuItem>
                <TreeMenuItem
                  value="people"
                  label="People"
                  icon={<Users className="size-4" />}
                  badge={5}
                />
                <TreeMenuItem
                  value="settings"
                  label="Settings"
                  icon={<Bolt className="size-4" />}
                />
              </TreeMenu>
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
