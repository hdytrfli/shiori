import { Bolt, BookOpen, Copy, Users } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { GroupWrapper } from "@/components/controls/group-wrapper"
import { Checkbox } from "@/components/forms/checkbox"
import { Combobox, MultiCombobox } from "@/components/forms/combobox"
import { DropdownSelect } from "@/components/forms/dropdown-select"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { MultiSelect } from "@/components/forms/multi-select"
import { OptionCard } from "@/components/forms/option-card"
import { RadioGroup } from "@/components/forms/radio"
import { Slider } from "@/components/forms/slider"
import { Switch } from "@/components/forms/switch"
import { Textarea } from "@/components/forms/textarea"
import { Text } from "@/components/foundations/text"
import { ContentLayout } from "@/components/layout/content-layout"
import { FormGrid } from "@/components/layout/form-grid"
import { Section } from "@/components/surfaces/section"
import { DataTableFilter } from "@/components/tables/data-table-filter"
import { FormPreviewContext, PreviewError, PreviewField } from "@/features/showcase/form-preview"
import {
  useFormPreview,
  type FormPreviewContent,
  type FormPreviewState,
} from "@/hooks/use-form-preview"
import { useToast } from "@/hooks/use-toast"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

const formStateOptions = [
  { value: "default", label: "Default" },
  { value: "error", label: "Error" },
  { value: "disabled", label: "Disabled" },
  { value: "readonly", label: "Read-only" },
]

const contentStateOptions = [
  { value: "default", label: "Default" },
  { value: "empty", label: "Empty" },
  { value: "filled", label: "Filled" },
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
  { value: "documents", label: "Documents", icon: <BookOpen /> },
  { value: "people", label: "People", icon: <Users /> },
  { value: "settings", label: "Settings", icon: <Bolt /> },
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
  const { formState, contentState, values, setFormState, setContentState, update } =
    useFormPreview()

  const {
    checked,
    sliderValue,
    status,
    visibility,
    iconSelect,
    dotSelect,
    groupSelect,
    filterValues,
    multiFilterValues,
    comboboxFilterValues,
    includeArchived,
    includeLost,
    notifications,
    visibilityDemo,
    multiValues,
    comboboxValue,
    multiCombobox,
    searchField,
    longSelect,
    longRecord,
  } = values

  const setChecked = (value: boolean) => update("checked", value)
  const setSliderValue = (value: number) => update("sliderValue", value)
  const setStatus = (value: string) => update("status", value)
  const setVisibility = (value: string) => update("visibility", value)
  const setIconSelect = (value: string) => update("iconSelect", value)
  const setDotSelect = (value: string) => update("dotSelect", value)
  const setGroupSelect = (value: string) => update("groupSelect", value)
  const setFilterValues = (value: string[]) => update("filterValues", value)
  const setMultiFilterValues = (value: string[]) => update("multiFilterValues", value)
  const setComboboxFilterValues = (value: string[]) => update("comboboxFilterValues", value)
  const setIncludeArchived = (value: boolean) => update("includeArchived", value)
  const setIncludeLost = (value: boolean) => update("includeLost", value)
  const setNotifications = (value: boolean) => update("notifications", value)
  const setVisibilityDemo = (value: string) => update("visibilityDemo", value)
  const setMultiValues = (value: string[]) => update("multiValues", value)
  const setComboboxValue = (value: string) => update("comboboxValue", value)
  const setMultiCombobox = (value: string[]) => update("multiCombobox", value)
  const setSearchField = (value: string) => update("searchField", value)
  const setLongSelect = (value: string) => update("longSelect", value)
  const setLongRecord = (value: string) => update("longRecord", value)

  return (
    <FormPreviewContext.Provider value={formState}>
      <ContentLayout>
        <Section
          title="Preview"
          description="Choose a form state and a content state to reflect them across the examples below.">
          <CatalogGroup>
            <CatalogItem
              name="Preview state"
              excerpt="Applied to every example below this section.">
              <FormGrid>
                <Field label="Form state">
                  <DropdownSelect
                    value={formState}
                    onChange={(value) => {
                      setFormState(value as FormPreviewState)
                    }}
                    options={formStateOptions}
                  />
                </Field>
                <Field label="Content state">
                  <DropdownSelect
                    value={contentState}
                    onChange={(value) => {
                      setContentState(value as FormPreviewContent)
                    }}
                    options={contentStateOptions}
                  />
                </Field>
              </FormGrid>
            </CatalogItem>
          </CatalogGroup>
        </Section>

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
                    key={contentState}
                    defaultValue={contentState === "filled" ? "Jane Cooper" : undefined}
                    placeholder="Enter full name"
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
                    key={contentState}
                    type="email"
                    defaultValue={contentState === "filled" ? "jane@example.com" : undefined}
                    placeholder="Enter email address"
                    required
                  />
                </PreviewField>
              </CatalogItem>
              <CatalogItem
                name="Input group"
                excerpt="A field and its action share one border and one set of end radii.">
                <div className="space-y-2">
                  <GroupWrapper className="w-full" invalid={formState === "error"}>
                    <Input
                      key={contentState}
                      className="min-w-0 flex-1"
                      hasError={formState === "error"}
                      readOnly={formState === "readonly"}
                      disabled={formState === "disabled"}
                      defaultValue={contentState === "filled" ? "Project Atlas" : undefined}
                      placeholder="Search records"
                    />
                    {formState !== "readonly" && (
                      <Button variant="secondary" disabled={formState === "disabled"}>
                        Search
                      </Button>
                    )}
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
                      key={contentState}
                      defaultValue={contentState === "empty" ? "" : "RF-2041"}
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
                          <Copy aria-hidden="true" />
                        </button>
                      }
                    />
                  </PreviewField>
                </FormGrid>
              </CatalogItem>
              <CatalogItem name="Password field" excerpt="Password fields use the browser mask.">
                <PreviewField label="Password" hint="At least eight characters.">
                  <Input
                    key={contentState}
                    type="password"
                    defaultValue={contentState === "filled" ? "correct-horse" : undefined}
                    placeholder="Enter password"
                  />
                </PreviewField>
              </CatalogItem>
              <CatalogItem
                name="Textarea"
                excerpt="Multi-line input for notes and longer descriptions.">
                <PreviewField label="Notes" hint="Visible to editors only.">
                  <Textarea
                    key={contentState}
                    defaultValue={
                      contentState === "filled" ? "A short note about this record." : undefined
                    }
                    placeholder="Enter a note"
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
              <CatalogItem name="Grouped select" excerpt="Long lists can be grouped under labels.">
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
                      invalid={formState === "error"}
                      readOnly={formState === "readonly"}
                      disabled={formState === "disabled"}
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
                excerpt="The same filter trigger, with a popover list of checkbox options.">
                <div className="space-y-2">
                  <DataTableFilter
                    variant="multi"
                    invalid={formState === "error"}
                    readOnly={formState === "readonly"}
                    disabled={formState === "disabled"}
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
                    invalid={formState === "error"}
                    readOnly={formState === "readonly"}
                    disabled={formState === "disabled"}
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
                      <Switch
                        checked={checked}
                        onChange={setChecked}
                        readOnly={formState === "readonly"}
                        disabled={formState === "disabled"}
                      />
                      Notifications
                    </label>
                    <label className="flex items-center gap-2 text-sm text-ink">
                      <Checkbox
                        checked={checked}
                        readOnly={formState === "readonly"}
                        disabled={formState === "disabled"}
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
              <CatalogItem
                name="Slider"
                excerpt="Range input that previews the hovered value in a tooltip.">
                <div className="space-y-2">
                  <Slider
                    value={sliderValue}
                    onChange={setSliderValue}
                    readOnly={formState === "readonly"}
                    disabled={formState === "disabled"}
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
                    readOnly={formState === "readonly"}
                    disabled={formState === "disabled"}
                    checked={includeArchived}
                    onChange={setIncludeArchived}
                    title="Include archived"
                    description="Show archived items in search results."
                  />
                  <OptionCard
                    control="checkbox"
                    readOnly={formState === "readonly"}
                    disabled={formState === "disabled"}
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
                    readOnly={formState === "readonly"}
                    disabled={formState === "disabled"}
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
                      readOnly={formState === "readonly"}
                      disabled={formState === "disabled"}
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
                      readOnly={formState === "readonly"}
                      disabled={formState === "disabled"}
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
        </ContentLayout>
      </ContentLayout>
    </FormPreviewContext.Provider>
  )
}
