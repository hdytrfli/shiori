import { Bolt, BookOpen, Copy, Users } from "lucide-react"
import * as React from "react"

import {
  Button,
  Checkbox,
  Combobox,
  DropdownSelect,
  FormGrid,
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
import {
  FormPreviewContext,
  PreviewError,
  PreviewField,
  type FormPreviewState,
} from "@/features/showcase/form-preview"
import { ValidatedFormExample } from "@/features/showcase/validated-form"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/format"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const previewStateOptions = [
  { value: "default", label: "Default" },
  { value: "empty", label: "Empty" },
  { value: "filled", label: "Filled" },
  { value: "readonly", label: "Read-only" },
  { value: "disabled", label: "Disabled" },
  { value: "error", label: "Error" },
]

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

const teamNames = [
  "Design",
  "Engineering",
  "Marketing",
  "Sales",
  "Support",
  "Finance",
  "Legal",
  "People",
  "Operations",
  "Research",
  "Data",
  "Platform",
  "Security",
  "Growth",
  "Partnerships",
  "Education",
  "Community",
  "Content",
  "Brand",
  "Strategy",
]

const longSelectOptions = teamNames.map((label) => {
  return { value: label.toLowerCase(), label }
})

const companyNames = [
  "Northwind",
  "Contoso",
  "Fabrikam",
  "Initech",
  "Umbrella",
  "Acme",
  "Globex",
  "Vandelay",
  "Soylent",
  "Hooli",
  "Pied Piper",
  "Aperture",
  "Black Mesa",
  "Wayne",
  "Stark",
  "Oscorp",
  "Cyberdyne",
  "Tyrell",
  "Weyland",
  "Massive Dynamic",
]

const longRecordOptions = companyNames.map((label) => {
  return { value: label.toLowerCase().replaceAll(" ", "-"), label }
})

export function FormsPage() {
  const toast = useToast()
  const [checked, setChecked] = React.useState(true)
  const [sliderValue, setSliderValue] = React.useState(68)
  const [status, setStatus] = React.useState("active")
  const [visibility, setVisibility] = React.useState("public")
  const [iconSelect, setIconSelect] = React.useState("documents")
  const [dotSelect, setDotSelect] = React.useState("active")
  const [groupSelect, setGroupSelect] = React.useState("active")
  const [filterValues, setFilterValues] = React.useState<string[]>([
    "active",
    "pending",
    "archived",
  ])
  const [multiFilterValues, setMultiFilterValues] = React.useState<string[]>(["active", "pending"])
  const [comboboxFilterValues, setComboboxFilterValues] = React.useState<string[]>(["active"])
  const [includeArchived, setIncludeArchived] = React.useState(true)
  const [includeLost, setIncludeLost] = React.useState(false)
  const [notifications, setNotifications] = React.useState(false)
  const [visibilityDemo, setVisibilityDemo] = React.useState("public")
  const [multiValues, setMultiValues] = React.useState<string[]>(["active", "pending", "archived"])
  const [comboboxValue, setComboboxValue] = React.useState("northwind")
  const [multiCombobox, setMultiCombobox] = React.useState<string[]>([
    "northwind",
    "acme",
    "contoso",
  ])
  const [searchField, setSearchField] = React.useState("")
  const [longSelect, setLongSelect] = React.useState("design")
  const [longRecord, setLongRecord] = React.useState("northwind")
  const [previewState, setPreviewState] = React.useState<FormPreviewState>("default")

  React.useEffect(() => {
    if (previewState === "empty") {
      setChecked(false)
      setSliderValue(0)
      setStatus("")
      setVisibility("")
      setIconSelect("")
      setDotSelect("")
      setGroupSelect("")
      setFilterValues([])
      setMultiFilterValues([])
      setComboboxFilterValues([])
      setIncludeArchived(false)
      setIncludeLost(false)
      setNotifications(false)
      setVisibilityDemo("")
      setMultiValues([])
      setComboboxValue("")
      setMultiCombobox([])
      setSearchField("")
      setLongSelect("")
      setLongRecord("")
      return
    }

    if (previewState === "filled") {
      setChecked(true)
      setSliderValue(68)
      setStatus("active")
      setVisibility("public")
      setIconSelect("documents")
      setDotSelect("active")
      setGroupSelect("admin")
      setFilterValues(["active", "pending", "archived"])
      setMultiFilterValues(["active", "pending", "archived"])
      setComboboxFilterValues(["active", "pending", "archived"])
      setIncludeArchived(true)
      setIncludeLost(true)
      setNotifications(true)
      setVisibilityDemo("public")
      setMultiValues(["active", "pending", "archived"])
      setComboboxValue("northwind")
      setMultiCombobox(["northwind", "acme", "contoso"])
      setSearchField("Project")
      setLongSelect("design")
      setLongRecord("northwind")
      return
    }

    if (previewState === "default") {
      setChecked(true)
      setSliderValue(68)
      setStatus("active")
      setVisibility("public")
      setIconSelect("documents")
      setDotSelect("active")
      setGroupSelect("active")
      setFilterValues(["active", "pending", "archived"])
      setMultiFilterValues(["active", "pending"])
      setComboboxFilterValues(["active"])
      setIncludeArchived(true)
      setIncludeLost(false)
      setNotifications(false)
      setVisibilityDemo("public")
      setMultiValues(["active", "pending", "archived"])
      setComboboxValue("northwind")
      setMultiCombobox(["northwind", "acme", "contoso"])
      setSearchField("")
      setLongSelect("design")
      setLongRecord("northwind")
    }
  }, [previewState])

  return (
    <FormPreviewContext.Provider value={previewState}>
      <ContentLayout>
        <Section
          title="Preview"
          description="Choose a state to reflect it across the form examples below. It applies to the subsequent inputs and controls.">
          <CatalogGroup>
            <CatalogItem
              name="Preview state"
              excerpt="Applied to every example below this section.">
              <DropdownSelect
                className="w-56"
                value={previewState}
                onChange={(value) => {
                  setPreviewState(value as FormPreviewState)
                }}
                options={previewStateOptions}
              />
            </CatalogItem>
          </CatalogGroup>
        </Section>

        <fieldset disabled={previewState === "disabled"} className="m-0 min-w-0 border-0 p-0">
          <div
            className={cn({
              "pointer-events-none": previewState === "disabled" || previewState === "readonly",
              "[&_[data-select-trigger]]:border-dashed [&_input]:border-dashed [&_textarea]:border-dashed":
                previewState === "readonly",
              "[&_[data-input-action]]:hidden [&_[data-select-indicator]]:hidden":
                previewState === "readonly",
            })}>
            <ContentLayout>
              <Section
                title="Text fields"
                description="Single-line and multi-line inputs share labels, hints, and focus treatment.">
                <CatalogGroup>
                  <CatalogItem
                    name="Text field"
                    excerpt="Single-line input with a label and an optional hint.">
                    <PreviewField label="Full name" hint="Shown on your profile and in activity.">
                      <Input
                        key={previewState}
                        defaultValue={previewState === "filled" ? "Jane Cooper" : undefined}
                        placeholder="Jane Cooper"
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Required field"
                    excerpt="A red asterisk marks fields that must be completed.">
                    <PreviewField
                      label="Email"
                      hint="Required fields are marked with a red asterisk."
                      required>
                      <Input
                        key={previewState}
                        type="email"
                        defaultValue={previewState === "filled" ? "jane@example.com" : undefined}
                        placeholder="jane@example.com"
                        required
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Input group"
                    excerpt="A field and its action share one border and one set of end radii.">
                    <div className="space-y-2">
                      <GroupWrapper className="w-full" invalid={previewState === "error"}>
                        <Input
                          key={previewState}
                          className="min-w-0 flex-1"
                          hasError={previewState === "error"}
                          defaultValue={previewState === "filled" ? "Project Atlas" : undefined}
                          placeholder="Search records"
                        />
                        <Button variant="secondary">Search</Button>
                      </GroupWrapper>
                      <PreviewError>Enter a search term.</PreviewError>
                    </div>
                  </CatalogItem>
                  <CatalogItem
                    name="Field with icons"
                    excerpt="Leading and trailing icons sit inside the field without shifting the text.">
                    <FormGrid>
                      <PreviewField label="Search">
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
                      </PreviewField>
                      <PreviewField label="Copy reference">
                        <Input
                          key={previewState}
                          defaultValue={previewState === "empty" ? "" : "RF-2041"}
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
                      </PreviewField>
                    </FormGrid>
                  </CatalogItem>
                  <CatalogItem
                    name="Password field"
                    excerpt="Password fields use the browser mask.">
                    <PreviewField label="Password" hint="At least eight characters.">
                      <Input
                        key={previewState}
                        type="password"
                        defaultValue={previewState === "filled" ? "correct-horse" : undefined}
                        placeholder="••••••••"
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Textarea"
                    excerpt="Multi-line input for notes and longer descriptions.">
                    <PreviewField label="Notes" hint="Visible to editors only.">
                      <Textarea
                        key={previewState}
                        defaultValue={
                          previewState === "filled" ? "A short note about this record." : undefined
                        }
                        placeholder="Add a note about this record…"
                      />
                    </PreviewField>
                  </CatalogItem>
                </CatalogGroup>
              </Section>

              <Section
                title="Selects"
                description="Pickers for fixed sets, with icons, status dots, and grouped options.">
                <CatalogGroup>
                  <CatalogItem name="Select" excerpt="A compact picker for a fixed set of options.">
                    <FormGrid>
                      <PreviewField label="Status">
                        <DropdownSelect
                          value={status}
                          onChange={setStatus}
                          options={statusOptions}
                          placeholder="Choose a status"
                        />
                      </PreviewField>
                      <PreviewField label="Visibility">
                        <DropdownSelect
                          value={visibility}
                          onChange={setVisibility}
                          options={visibilityOptions}
                          placeholder="Choose visibility"
                        />
                      </PreviewField>
                    </FormGrid>
                  </CatalogItem>
                  <CatalogItem name="Select with icons" excerpt="Options can carry a leading icon.">
                    <PreviewField label="Category">
                      <DropdownSelect
                        value={iconSelect}
                        onChange={setIconSelect}
                        options={iconSelectOptions}
                        placeholder="Choose a category"
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Select with dots"
                    excerpt="Status options use the same dots as badges.">
                    <PreviewField label="Status">
                      <DropdownSelect
                        value={dotSelect}
                        onChange={setDotSelect}
                        options={dotSelectOptions}
                        placeholder="Choose a status"
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Grouped select"
                    excerpt="Long lists can be grouped under labels.">
                    <PreviewField label="Role or status">
                      <DropdownSelect
                        value={groupSelect}
                        onChange={setGroupSelect}
                        options={groupedSelectOptions}
                        placeholder="Choose a role or status"
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Long select"
                    excerpt="Long option lists scroll inside the menu while the footer stays pinned.">
                    <PreviewField label="Team">
                      <DropdownSelect
                        value={longSelect}
                        onChange={setLongSelect}
                        options={longSelectOptions}
                        placeholder="Choose a team"
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Multi select"
                    excerpt="Checkbox options keep the menu open, and the trigger summarizes the selection.">
                    <PreviewField label="Status">
                      <MultiSelect
                        value={multiValues}
                        onChange={setMultiValues}
                        options={statusOptions}
                        placeholder="Choose statuses"
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Combobox"
                    excerpt="A searchable picker for long lists; Enter chooses the first match.">
                    <PreviewField label="Record">
                      <Combobox
                        value={comboboxValue}
                        onChange={setComboboxValue}
                        options={recordSelectOptions}
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Long combobox"
                    excerpt="Search a long list; results scroll while the card footer stays fixed.">
                    <PreviewField label="Company">
                      <Combobox
                        value={longRecord}
                        onChange={setLongRecord}
                        options={longRecordOptions}
                        placeholder="Choose a company"
                      />
                    </PreviewField>
                  </CatalogItem>
                  <CatalogItem
                    name="Multi combobox"
                    excerpt="Search and toggle several values without closing the list.">
                    <PreviewField label="Records">
                      <MultiCombobox
                        value={multiCombobox}
                        onChange={setMultiCombobox}
                        options={recordSelectOptions}
                      />
                    </PreviewField>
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
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <DataTableFilter
                          invalid={previewState === "error"}
                          filter={{
                            id: "status",
                            label: "Status",
                            options: statusOptions,
                            value: filterValues,
                            onChange: setFilterValues,
                          }}
                        />
                      </div>
                      <PreviewError>Choose at least one filter.</PreviewError>
                    </div>
                  </CatalogItem>
                  <CatalogItem
                    name="Multi-select filter"
                    excerpt="The same filter trigger, with a dropdown-menu list of checkbox options.">
                    <div className="space-y-2">
                      <DataTableFilter
                        variant="multi"
                        invalid={previewState === "error"}
                        filter={{
                          id: "status",
                          label: "Status",
                          options: statusOptions,
                          value: multiFilterValues,
                          onChange: setMultiFilterValues,
                        }}
                      />
                      <PreviewError>Choose at least one filter.</PreviewError>
                    </div>
                  </CatalogItem>
                  <CatalogItem
                    name="Combobox filter"
                    excerpt="The same filter trigger, with a fixed search field and a scrollable option list.">
                    <div className="space-y-2">
                      <DataTableFilter
                        variant="combobox"
                        invalid={previewState === "error"}
                        filter={{
                          id: "status",
                          label: "Status",
                          options: statusOptions,
                          value: comboboxFilterValues,
                          onChange: setComboboxFilterValues,
                        }}
                      />
                      <PreviewError>Choose at least one filter.</PreviewError>
                    </div>
                  </CatalogItem>
                </CatalogGroup>
              </Section>

              <Section
                title="Toggles and ranges"
                description="Binary settings and bounded numeric ranges.">
                <CatalogGroup>
                  <CatalogItem
                    name="Toggles"
                    excerpt="Switch for binary settings, checkbox for selections.">
                    <div className="space-y-2">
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
                      <PreviewError>Choose a preference.</PreviewError>
                    </div>
                  </CatalogItem>
                  <CatalogItem name="Slider" excerpt="Range input for a bounded numeric value.">
                    <div className="space-y-2">
                      <Slider
                        value={sliderValue}
                        onChange={setSliderValue}
                        aria-label="Demo slider"
                      />
                      <Text size="xs" tone="muted">
                        {sliderValue} / 100
                      </Text>
                      <PreviewError>Choose a value.</PreviewError>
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
                      <PreviewError>Choose at least one option.</PreviewError>
                    </div>
                  </CatalogItem>
                  <CatalogItem
                    name="Switch card"
                    excerpt="Clicking anywhere in the container flips the switch.">
                    <div className="space-y-2">
                      <OptionCard
                        control="switch"
                        checked={notifications}
                        onChange={setNotifications}
                        title="Email notifications"
                        description="Send a digest when items change."
                      />
                      <PreviewError>Choose whether to send notifications.</PreviewError>
                    </div>
                  </CatalogItem>
                  <CatalogItem
                    name="Radio cards"
                    excerpt="Each container selects its option inside a radio group.">
                    <div className="w-full space-y-2">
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
                      <PreviewError>Choose who can view the workspace.</PreviewError>
                    </div>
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
          </div>
        </fieldset>
      </ContentLayout>
    </FormPreviewContext.Provider>
  )
}
