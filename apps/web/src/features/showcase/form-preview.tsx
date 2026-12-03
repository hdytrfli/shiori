import * as React from "react"

import { Field } from "@/components/forms/field"
import type { FormPreviewState } from "@/hooks/use-form-preview"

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
