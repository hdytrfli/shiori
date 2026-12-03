import {
  FilterApply,
  FilterBody,
  FilterContent,
  FilterFooter,
  FilterOptions,
  FilterReset,
  FilterRoot,
  FilterSearch,
  FilterTrigger,
} from "@/components/tables/filter"

import type { DataTableFilterConfig } from "./types"

export function DataTableFilter({
  filter,
  invalid = false,
  readOnly = false,
  disabled = false,
  variant = "checkbox",
}: {
  filter: DataTableFilterConfig
  invalid?: boolean
  readOnly?: boolean
  disabled?: boolean
  variant?: "checkbox" | "multi" | "combobox"
}) {
  return (
    <FilterRoot
      options={filter.options}
      value={filter.value}
      onChange={filter.onChange}
      invalid={invalid}
      readOnly={readOnly}
      disabled={disabled}>
      <FilterTrigger label={filter.label} />
      {!readOnly && (
        <FilterContent>
          <FilterBody>
            {variant === "combobox" && (
              <FilterSearch placeholder={"Search " + filter.label.toLowerCase() + "…"} />
            )}
            <FilterOptions />
          </FilterBody>
          <FilterFooter>
            <FilterReset />
            <FilterApply />
          </FilterFooter>
        </FilterContent>
      )}
    </FilterRoot>
  )
}
