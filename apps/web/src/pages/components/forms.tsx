import { Bolt, BookOpen, Copy, Users } from "lucide-react"
import * as React from "react"

import {
  Button,
  Checkbox,
  Combobox,
  DropdownSelect,
  Field,
  GroupWrapper,
  Input,
  MultiCombobox,
  MultiSelect,
  OptionCard,
  RadioGroup,
  Slider,
  Switch,
  Text,
  Textarea,
} from "@/components"
import { ContentLayout } from "@/components/layout/content-layout"
import { Section } from "@/components/surfaces/section"
import { DataTableFilter } from "@/components/tables/data-table-filter"
import { ValidatedFormExample } from "@/features/showcase/validated-form"
import { useToast } from "@/hooks/use-toast"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const statusOptions = [
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "archived", label: "Archived" },
]

const visibilityOptions = [
  { value: "public", label: "Public" },
  { value: "restricted", label: "Restricted" },
]

const iconSelectOptions = [
  { value: "documents", label: "Documents", icon: <BookOpen className="size-4" /> },
  { value: "people", label: "People", icon: <Users className="size-4" /> },
  { value: "settings", label: "Settings", icon: <Bolt className="size-4" /> },
]

const dotSelectOptions = [
  {
    value: "active",
    label: "Active",
    icon: <span className="size-1.5 rounded-full bg-emerald-500" />,
  },
  {
    value: "pending",
    label: "Pending",
    icon: <span className="size-1.5 rounded-full bg-sky-500" />,
  },
  {
    value: "failed",
    label: "Failed",
    icon: <span className="size-1.5 rounded-full bg-rose-600" />,
  },
  {
    value: "archived",
    label: "Archived",
    icon: <span className="size-1.5 rounded-full bg-subtle" />,
  },
]

const recordSelectOptions = [
  { value: "northwind", label: "Northwind", group: "Clients" },
  { value: "contoso", label: "Contoso", group: "Clients" },
  { value: "fabrikam", label: "Fabrikam", group: "Partners" },
  { value: "initech", label: "Initech", group: "Partners" },
  { value: "umbrella", label: "Umbrella", group: "Internal" },
  { value: "acme", label: "Acme", group: "Internal" },
]

const groupedSelectOptions = [
  { value: "active", label: "Active", group: "Status" },
  { value: "pending", label: "Pending", group: "Status" },
  { value: "archived", label: "Archived", group: "Status" },
  { value: "admin", label: "Administrator", group: "Role" },
  { value: "member", label: "Member", group: "Role" },
]

export function FormsPage() {
  const toast = useToast()
  const [checked, setChecked] = React.useState(true)
  const [sliderValue, setSliderValue] = React.useState(68)
  const [status, setStatus] = React.useState("active")
  const [visibility, setVisibility] = React.useState("public")
  const [iconSelect, setIconSelect] = React.useState("documents")
  const [dotSelect, setDotSelect] = React.useState("active")
  const [groupSelect, setGroupSelect] = React.useState("active")
  const [filterValues, setFilterValues] = React.useState<string[]>(["active"])
  const [includeArchived, setIncludeArchived] = React.useState(true)
  const [includeLost, setIncludeLost] = React.useState(false)
  const [notifications, setNotifications] = React.useState(false)
  const [visibilityDemo, setVisibilityDemo] = React.useState("public")
  const [multiValues, setMultiValues] = React.useState<string[]>(["active", "pending"])
  const [comboboxValue, setComboboxValue] = React.useState("northwind")
  const [multiCombobox, setMultiCombobox] = React.useState<string[]>(["northwind", "acme"])
  const [searchField, setSearchField] = React.useState("")

  return (
    <ContentLayout>
      <Section
        title="Text fields"
        description="Single-line and multi-line inputs share labels, hints, and focus treatment.">
        <CatalogGroup>
          <CatalogItem
            name="Text field"
            excerpt="Single-line input with a label and an optional hint.">
            <Field label="Full name" hint="Shown on your profile and in activity.">
              <Input placeholder="Jane Cooper" />
            </Field>
          </CatalogItem>
          <CatalogItem
            name="Required field"
            excerpt="A red asterisk marks fields that must be completed.">
            <Field label="Email" hint="Required fields are marked with a red asterisk." required>
              <Input type="email" placeholder="jane@example.com" required />
            </Field>
          </CatalogItem>
          <CatalogItem
            name="Disabled field"
            excerpt="The value stays readable while editing is blocked.">
            <Field label="Account ID">
              <Input placeholder="ACC-2041" disabled />
            </Field>
          </CatalogItem>
          <CatalogItem
            name="Failed field"
            excerpt="The error replaces the hint and switches the control to the error border.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Username" error="Use at least three characters.">
                <Input defaultValue="ab" />
              </Field>
              <Field label="Notes" error="Notes cannot exceed 500 characters.">
                <Textarea defaultValue="A note that is too long." />
              </Field>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Input group"
            excerpt="A field and its action share one border and one set of end radii.">
            <GroupWrapper className="w-full max-w-md">
              <Input className="min-w-0 flex-1" placeholder="Search records" />
              <Button variant="secondary">Search</Button>
            </GroupWrapper>
          </CatalogItem>
          <CatalogItem
            name="Field with icons"
            excerpt="Leading and trailing icons sit inside the field without shifting the text.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Search">
                <Input
                  type="search"
                  value={searchField}
                  placeholder="Search records"
                  onChange={(event) => {
                    setSearchField(event.target.value)
                  }}
                  onClear={() => {
                    setSearchField("")
                  }}
                />
              </Field>
              <Field label="Copy reference">
                <Input
                  defaultValue="RF-2041"
                  trailingIcon={
                    <button
                      type="button"
                      aria-label="Copy reference"
                      className="text-ink-muted transition-colors hover:text-ink"
                      onClick={() => {
                        void navigator.clipboard.writeText("RF-2041")
                        toast({
                          title: "Copied",
                          description: "Reference copied to the clipboard.",
                          tone: "success",
                        })
                      }}>
                      <Copy className="size-4" aria-hidden="true" />
                    </button>
                  }
                />
              </Field>
            </div>
          </CatalogItem>
          <CatalogItem name="Password field" excerpt="Password fields use the browser mask.">
            <Field label="Password" hint="At least eight characters.">
              <Input type="password" placeholder="••••••••" />
            </Field>
          </CatalogItem>
          <CatalogItem
            name="Textarea"
            excerpt="Multi-line input for notes and longer descriptions.">
            <Field label="Notes" hint="Visible to editors only.">
              <Textarea placeholder="Add a note about this record…" />
            </Field>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Selects"
        description="Pickers for fixed sets, with icons, status dots, and grouped options.">
        <CatalogGroup>
          <CatalogItem name="Select" excerpt="A compact picker for a fixed set of options.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Status">
                <DropdownSelect value={status} onChange={setStatus} options={statusOptions} />
              </Field>
              <Field label="Visibility">
                <DropdownSelect
                  value={visibility}
                  onChange={setVisibility}
                  options={visibilityOptions}
                />
              </Field>
            </div>
          </CatalogItem>
          <CatalogItem name="Select with icons" excerpt="Options can carry a leading icon.">
            <Field label="Category">
              <DropdownSelect
                value={iconSelect}
                onChange={setIconSelect}
                options={iconSelectOptions}
              />
            </Field>
          </CatalogItem>
          <CatalogItem
            name="Select with dots"
            excerpt="Status options use the same dots as badges.">
            <Field label="Status">
              <DropdownSelect
                value={dotSelect}
                onChange={setDotSelect}
                options={dotSelectOptions}
              />
            </Field>
          </CatalogItem>
          <CatalogItem name="Grouped select" excerpt="Long lists can be grouped under labels.">
            <Field label="Role or status">
              <DropdownSelect
                value={groupSelect}
                onChange={setGroupSelect}
                options={groupedSelectOptions}
              />
            </Field>
          </CatalogItem>
          <CatalogItem
            name="Multi select"
            excerpt="Checkbox options keep the menu open, and the trigger summarizes the selection.">
            <Field label="Status">
              <MultiSelect value={multiValues} onChange={setMultiValues} options={statusOptions} />
            </Field>
          </CatalogItem>
          <CatalogItem
            name="Combobox"
            excerpt="A searchable picker for long lists; Enter chooses the first match.">
            <Field label="Record">
              <Combobox
                value={comboboxValue}
                onChange={setComboboxValue}
                options={recordSelectOptions}
              />
            </Field>
          </CatalogItem>
          <CatalogItem
            name="Multi combobox"
            excerpt="Search and toggle several values without closing the list.">
            <Field label="Records">
              <MultiCombobox
                value={multiCombobox}
                onChange={setMultiCombobox}
                options={recordSelectOptions}
              />
            </Field>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Filters"
        description="Toolbar filters keep their selection in a popover and commit on apply.">
        <CatalogGroup>
          <CatalogItem
            name="Filter button"
            excerpt="Shows the selected values, clears from the trigger, and applies from the footer.">
            <div className="flex flex-wrap items-center gap-2">
              <DataTableFilter
                filter={{
                  id: "status",
                  label: "Status",
                  options: statusOptions,
                  value: filterValues,
                  onChange: setFilterValues,
                }}
              />
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section title="Toggles and ranges" description="Binary settings and bounded numeric ranges.">
        <CatalogGroup>
          <CatalogItem
            name="Toggles"
            excerpt="Switch for binary settings, checkbox for selections.">
            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-sm text-ink">
                <Switch checked={checked} onChange={setChecked} />
                Notifications
              </label>
              <label className="flex items-center gap-2 text-sm text-ink">
                <Checkbox
                  checked={checked}
                  onCheckedChange={(value) => {
                    return setChecked(value === true)
                  }}
                />
                Include archived
              </label>
            </div>
          </CatalogItem>
          <CatalogItem name="Slider" excerpt="Range input for a bounded numeric value.">
            <div className="space-y-2">
              <Slider value={sliderValue} onChange={setSliderValue} aria-label="Demo slider" />
              <Text size="xs" tone="muted">
                {sliderValue} / 100
              </Text>
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Choice cards"
        description="Title, description, and control in one clickable container.">
        <CatalogGroup>
          <CatalogItem
            name="Checkbox cards"
            excerpt="Each card toggles independently, so several can be selected.">
            <div className="w-full space-y-2">
              <OptionCard
                control="checkbox"
                checked={includeArchived}
                onChange={setIncludeArchived}
                title="Include archived"
                description="Show archived items in search results."
              />
              <OptionCard
                control="checkbox"
                checked={includeLost}
                onChange={setIncludeLost}
                title="Include deleted"
                description="Keep deleted items visible in the list."
              />
            </div>
          </CatalogItem>
          <CatalogItem
            name="Switch card"
            excerpt="Clicking anywhere in the container flips the switch.">
            <OptionCard
              control="switch"
              checked={notifications}
              onChange={setNotifications}
              title="Email notifications"
              description="Send a digest when items change."
            />
          </CatalogItem>
          <CatalogItem
            name="Radio cards"
            excerpt="Each container selects its option inside a radio group.">
            <RadioGroup
              value={visibilityDemo}
              onValueChange={setVisibilityDemo}
              className="w-full space-y-2">
              <OptionCard
                control="radio"
                value="public"
                checked={visibilityDemo === "public"}
                onChange={() => {
                  return setVisibilityDemo("public")
                }}
                title="Public"
                description="Anyone with access can view the workspace."
              />
              <OptionCard
                control="radio"
                value="restricted"
                checked={visibilityDemo === "restricted"}
                onChange={() => {
                  return setVisibilityDemo("restricted")
                }}
                title="Restricted"
                description="Only administrators can open the workspace."
              />
            </RadioGroup>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Validated form"
        description="React Hook Form validates fields, renders inline errors, and drives the submit state.">
        <CatalogGroup>
          <CatalogItem
            name="Complex form"
            excerpt="Text, combobox, select, multi-select, radio cards, textarea, and switch, each with inline errors.">
            <ValidatedFormExample />
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
