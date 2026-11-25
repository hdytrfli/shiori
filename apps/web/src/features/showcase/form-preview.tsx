import * as React from "react"

import { Field } from "@/components"

export type FormPreviewState = "default" | "error" | "disabled" | "readonly"

export type FormPreviewContent = "default" | "empty" | "filled"

export const FormPreviewContext = React.createContext<FormPreviewState>("default")

export function PreviewField(props: React.ComponentProps<typeof Field>) {
  const state = React.useContext(FormPreviewContext)
  const previewError = state === "error" ? "This field has an error." : undefined
  const childProps =
    state === "readonly" ? { readOnly: true } : state === "disabled" ? { disabled: true } : {}
  const child = React.isValidElement(props.children)
    ? React.cloneElement(props.children as React.ReactElement<Record<string, unknown>>, childProps)
    : props.children

  return (
    <Field {...props} error={props.error ?? previewError}>
      {child}
    </Field>
  )
}

export function PreviewError({ children }: { children: React.ReactNode }) {
  const state = React.useContext(FormPreviewContext)

  if (state !== "error") return null

  return <p className="text-xs text-rose-600">{children}</p>
}

export interface PreviewValues {
  checked: boolean
  sliderValue: number
  status: string
  visibility: string
  iconSelect: string
  dotSelect: string
  groupSelect: string
  filterValues: string[]
  multiFilterValues: string[]
  comboboxFilterValues: string[]
  includeArchived: boolean
  includeLost: boolean
  notifications: boolean
  visibilityDemo: string
  multiValues: string[]
  comboboxValue: string
  multiCombobox: string[]
  searchField: string
  longSelect: string
  longRecord: string
}

const DEFAULT_VALUES: PreviewValues = {
  checked: true,
  sliderValue: 68,
  status: "active",
  visibility: "public",
  iconSelect: "documents",
  dotSelect: "active",
  groupSelect: "active",
  filterValues: ["active", "pending", "archived"],
  multiFilterValues: ["active", "pending"],
  comboboxFilterValues: ["active"],
  includeArchived: true,
  includeLost: false,
  notifications: false,
  visibilityDemo: "public",
  multiValues: ["active", "pending", "archived"],
  comboboxValue: "northwind",
  multiCombobox: ["northwind", "acme", "contoso"],
  searchField: "",
  longSelect: "design",
  longRecord: "northwind",
}

const EMPTY_VALUES: PreviewValues = {
  checked: false,
  sliderValue: 0,
  status: "",
  visibility: "",
  iconSelect: "",
  dotSelect: "",
  groupSelect: "",
  filterValues: [],
  multiFilterValues: [],
  comboboxFilterValues: [],
  includeArchived: false,
  includeLost: false,
  notifications: false,
  visibilityDemo: "",
  multiValues: [],
  comboboxValue: "",
  multiCombobox: [],
  searchField: "",
  longSelect: "",
  longRecord: "",
}

const FILLED_VALUES: PreviewValues = {
  ...DEFAULT_VALUES,
  groupSelect: "admin",
  multiFilterValues: ["active", "pending", "archived"],
  comboboxFilterValues: ["active", "pending", "archived"],
  includeLost: true,
  notifications: true,
  searchField: "Project",
}

interface PreviewStore {
  formState: FormPreviewState
  contentState: FormPreviewContent
  values: PreviewValues
}

type PreviewAction =
  | { type: "formState"; value: FormPreviewState }
  | { type: "contentState"; value: FormPreviewContent }
  | { type: "update"; value: Partial<PreviewValues> }

const INITIAL_STORE: PreviewStore = {
  formState: "default",
  contentState: "default",
  values: DEFAULT_VALUES,
}

function previewReducer(state: PreviewStore, action: PreviewAction): PreviewStore {
  if (action.type === "formState") {
    return { ...state, formState: action.value }
  }

  if (action.type === "contentState") {
    const values =
      action.value === "empty"
        ? EMPTY_VALUES
        : action.value === "filled"
          ? FILLED_VALUES
          : DEFAULT_VALUES

    return { ...state, contentState: action.value, values }
  }

  return { ...state, values: { ...state.values, ...action.value } }
}

export function useFormPreview() {
  const [state, dispatch] = React.useReducer(previewReducer, INITIAL_STORE)

  const setFormState = (value: FormPreviewState) => {
    dispatch({ type: "formState", value })
  }

  const setContentState = (value: FormPreviewContent) => {
    dispatch({ type: "contentState", value })
  }

  const update = <Key extends keyof PreviewValues>(key: Key, value: PreviewValues[Key]) => {
    dispatch({ type: "update", value: { [key]: value } as Partial<PreviewValues> })
  }

  return {
    formState: state.formState,
    contentState: state.contentState,
    values: state.values,
    setFormState,
    setContentState,
    update,
  }
}
