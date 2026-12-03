import {
  ArrowUpRight,
  Bell,
  Check,
  Copy,
  FolderInput,
  Info,
  OctagonAlert,
  Pencil,
  Trash2,
  TriangleAlert,
  X,
} from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { DropdownSelect } from "@/components/forms/dropdown-select"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { Textarea } from "@/components/forms/textarea"
import { Avatar } from "@/components/foundations/avatar"
import { TextLink } from "@/components/foundations/text-link"
import { ContentLayout } from "@/components/layout/content-layout"
import { NavDrawer } from "@/components/navigation/nav-drawer"
import {
  CommandBar,
  CommandBarBar,
  CommandBarCommand,
  CommandBarSeperator,
  CommandBarValue,
} from "@/components/overlays/command-bar"
import { ConfirmDialog } from "@/components/overlays/confirm-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/overlays/dialog"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/overlays/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSubMenu,
  DropdownMenuSubMenuContent,
  DropdownMenuSubMenuTrigger,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { HoverPopover } from "@/components/overlays/hover-popover"
import { Section } from "@/components/surfaces/section"
import { useToast } from "@/hooks/use-toast"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const statusOptions = [
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "archived", label: "Archived" },
]

const longMenuItems = [
  "Open",
  "Edit",
  "Duplicate",
  "Share",
  "Export",
  "Print",
  "Move",
  "Copy link",
  "Download",
  "Add to favorites",
  "Rename",
  "Archive",
  "Restore",
  "Merge",
  "Split",
  "Assign",
  "Notify",
  "Delete",
]

export function OverlaysPage() {
  const toast = useToast()
  const [status, setStatus] = React.useState("active")
  const [commandOpen, setCommandOpen] = React.useState(false)
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [navOpen, setNavOpen] = React.useState(false)
  const [radio, setRadio] = React.useState("active")

  return (
    <ContentLayout>
      <Section
        title="Dialogs, drawers, and toasts"
        description="Overlays interrupt, hold detail, or confirm. The scrim and surface are shared so they feel like one system.">
        <CatalogGroup>
          <CatalogItem
            name="Complex dialog"
            excerpt="For forms or multi-step content that needs more room.">
            <Dialog>
              <DialogTrigger asChild>
                <Button>Open dialog</Button>
              </DialogTrigger>
              <DialogContent className="flex max-h-svh flex-col gap-4">
                <DialogHeader className="gap-y-2">
                  <DialogTitle>New acquisition</DialogTitle>
                  <DialogDescription>
                    The body scrolls when the form exceeds the dialog height.
                  </DialogDescription>
                </DialogHeader>
                <form
                  className="flex min-h-0 flex-1 flex-col gap-4"
                  onSubmit={(event) => {
                    event.preventDefault()
                  }}>
                  <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
                    <Field label="Title" required>
                      <Input placeholder="Enter a project name" />
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Owner" required>
                        <Input placeholder="Choose an owner" />
                      </Field>
                      <Field label="Reference">
                        <Input placeholder="Enter a reference" />
                      </Field>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Team">
                        <Input placeholder="Choose a team" />
                      </Field>
                      <Field label="Start year">
                        <Input type="number" placeholder="Enter a start year" />
                      </Field>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Region">
                        <Input placeholder="Choose a region" />
                      </Field>
                      <Field label="Priority">
                        <Input placeholder="Choose a priority" />
                      </Field>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Status">
                        <DropdownSelect
                          value={status}
                          onChange={setStatus}
                          options={statusOptions}
                        />
                      </Field>
                      <Field label="Type">
                        <Input placeholder="Choose a type" />
                      </Field>
                    </div>
                    <Field label="Notes">
                      <Textarea rows={3} placeholder="Context, goals, or constraints." />
                    </Field>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="secondary">
                      Cancel
                    </Button>
                    <Button type="submit">
                      <ArrowUpRight />
                      Save project
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </CatalogItem>
          <CatalogItem
            name="Confirmation dialog"
            excerpt="A small, focused decision for destructive or irreversible actions.">
            <Button
              variant="secondary"
              onClick={() => {
                return setConfirmOpen(true)
              }}>
              <Trash2 />
              Delete record
            </Button>
            <ConfirmDialog
              open={confirmOpen}
              onOpenChange={setConfirmOpen}
              description={
                <React.Fragment>
                  <span className="block font-medium text-ink">Delete this record?</span>
                  <span className="mt-1 block">
                    This removes it permanently and cannot be undone.
                  </span>
                </React.Fragment>
              }
              confirmLabel="Delete record"
              tone="danger"
              onConfirm={() => {
                return toast({
                  title: "Record deleted",
                  description: "The demo record was removed from the list.",
                  tone: "success",
                })
              }}
            />
          </CatalogItem>
          <CatalogItem
            name="Sheet"
            excerpt="A right-side drawer for detail editing without leaving the list.">
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="secondary">Open sheet</Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Record details</DrawerTitle>
                </DrawerHeader>
                <DrawerBody>
                  <p className="text-sm text-ink-muted">
                    Sheets are used for record and account detail edits.
                  </p>
                </DrawerBody>
                <DrawerFooter>
                  <DrawerClose asChild>
                    <Button variant="secondary">Close</Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </CatalogItem>
          <CatalogItem
            name="Navigation drawer"
            excerpt="A left-side, edge-to-edge drawer for primary navigation on small screens.">
            <Button
              variant="secondary"
              onClick={() => {
                return setNavOpen(true)
              }}>
              Open navigation
            </Button>
            <NavDrawer open={navOpen} onOpenChange={setNavOpen} footer="Workspace links">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink">Navigation</span>
                  <Button
                    variant="ghost"
                    shape="icon"
                    size="sm"
                    onClick={() => {
                      return setNavOpen(false)
                    }}
                    tooltip="Close navigation">
                    <X aria-hidden="true" />
                  </Button>
                </div>
                <nav className="space-y-1">
                  {["Overview", "Projects", "Components"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        return setNavOpen(false)
                      }}
                      className="flex w-full items-center rounded-md px-2 py-1.5 text-left text-sm font-medium text-ink-muted transition hover:bg-surface-muted hover:text-ink">
                      {item}
                    </button>
                  ))}
                </nav>
              </div>
            </NavDrawer>
          </CatalogItem>
          <CatalogItem
            name="Toast"
            excerpt="One surface for completed work, context, risk, and failures.">
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                onClick={() => {
                  return toast({
                    title: "Record added",
                    description: "The list has been refreshed.",
                    tone: "success",
                  })
                }}>
                <Check />
                Success
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  return toast({
                    title: "Sync in progress",
                    description: "Changes will appear as soon as they are indexed.",
                    tone: "info",
                  })
                }}>
                <Info />
                Info
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  return toast({
                    title: "Limit reached",
                    description: "Remove an item before adding another.",
                    tone: "warning",
                  })
                }}>
                <TriangleAlert />
                Warning
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  return toast({
                    title: "Could not save record",
                    description: "The connection was interrupted. Try again.",
                    tone: "error",
                  })
                }}>
                <OctagonAlert />
                Error
              </Button>
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Dropdowns"
        description="Menus keep actions close to the control that owns them.">
        <CatalogGroup>
          <CatalogItem
            name="Action menu"
            excerpt="Plain actions, labels, checkbox items, radio groups, separators, right-aligned icons, and a card footer.">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">Open menu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                footer={<DropdownMenuFooter>Actions apply to the selected row</DropdownMenuFooter>}>
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem icon={<Pencil />}>Edit record</DropdownMenuItem>
                <DropdownMenuItem icon={<Copy />}>Duplicate</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Options</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked
                  onCheckedChange={() => {
                    return undefined
                  }}
                  icon={<Bell />}>
                  Notify people
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={radio} onValueChange={setRadio}>
                  <DropdownMenuRadioItem
                    value="active"
                    iconType="none"
                    icon={<span className="size-1.5 rounded-full bg-emerald-500" />}>
                    Active
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem
                    value="pending"
                    iconType="none"
                    icon={<span className="size-1.5 rounded-full bg-sky-500" />}>
                    Pending
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem icon={<Trash2 />} tone="danger">
                  Delete record
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CatalogItem>
          <CatalogItem
            name="Submenu"
            excerpt="Nested actions open beside the parent item and keep the menu open.">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">Open submenu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                footer={<DropdownMenuFooter>Actions apply to the selected row</DropdownMenuFooter>}>
                <DropdownMenuItem icon={<Pencil />}>Edit record</DropdownMenuItem>
                <DropdownMenuSubMenu>
                  <DropdownMenuSubMenuTrigger>
                    <span className="flex size-4 shrink-0 items-center text-ink-muted">
                      <FolderInput aria-hidden="true" />
                    </span>
                    Move to
                  </DropdownMenuSubMenuTrigger>
                  <DropdownMenuSubMenuContent>
                    <DropdownMenuItem>Backlog</DropdownMenuItem>
                    <DropdownMenuItem>In progress</DropdownMenuItem>
                    <DropdownMenuItem>Done</DropdownMenuItem>
                  </DropdownMenuSubMenuContent>
                </DropdownMenuSubMenu>
                <DropdownMenuSeparator />
                <DropdownMenuItem icon={<Trash2 />} tone="danger">
                  Delete record
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CatalogItem>
          <CatalogItem
            name="Long menu"
            excerpt="Long menus cap their height, scroll the actions, and keep the footer visible.">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">Open long menu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                footer={<DropdownMenuFooter>{longMenuItems.length} actions</DropdownMenuFooter>}>
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                {longMenuItems.map((item) => {
                  return <DropdownMenuItem key={item}>{item}</DropdownMenuItem>
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Hover popovers"
        description="Hover cards preview a record without navigating away.">
        <CatalogGroup>
          <CatalogItem
            name="Hover card"
            excerpt="A full card with a body and footer, anchored to the trigger.">
            <HoverPopover
              id="component-popover"
              content={
                <div className="space-y-1">
                  <p className="text-sm font-medium text-ink">Project Atlas</p>
                  <p className="text-xs text-ink-muted">Avery Chen · 2026</p>
                </div>
              }
              footer={<TextLink href="#">Open in workspace</TextLink>}>
              <Avatar name="Avery Chen" tabIndex={0} aria-label="Avery Chen" />
            </HoverPopover>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Command bar"
        description="Bulk actions appear in a compact bar with keyboard shortcuts.">
        <CatalogGroup>
          <CatalogItem
            name="Bulk commands"
            excerpt="Shows the selected count and shortcut-driven actions.">
            <div className="space-y-3">
              <Button
                variant="secondary"
                onClick={() => {
                  return setCommandOpen((current) => {
                    return !current
                  })
                }}>
                Toggle command bar
              </Button>
              <CommandBar open={commandOpen}>
                <CommandBarBar>
                  <CommandBarValue>2 selected</CommandBarValue>
                  <CommandBarSeperator />
                  <CommandBarCommand
                    label="Delete"
                    action={() => {
                      return toast({
                        title: "Deleted",
                        description: "The demo record was removed.",
                        tone: "success",
                      })
                    }}
                    shortcut={{ shortcut: "d" }}
                  />
                  <CommandBarSeperator />
                  <CommandBarCommand
                    label="Reset"
                    action={() => {
                      return setCommandOpen(false)
                    }}
                    shortcut={{ shortcut: "Escape", label: "esc" }}
                  />
                </CommandBarBar>
              </CommandBar>
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
