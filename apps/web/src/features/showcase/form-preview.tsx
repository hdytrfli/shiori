import * as React from "react"

import { Field } from "@/components"

export type FormPreviewState = "default" | "empty" | "filled" | "readonly" | "disabled" | "error"

export const FormPreviewContext = React.createContext<FormPreviewState>("default")

export function PreviewField(props: React.ComponentProps<typeof Field>) {
  const state = React.useContext(FormPreviewContext)
  const previewError = state === "error" ? "This field has an error." : undefined

  return <Field {...props} error={props.error ?? previewError} />
}

export function PreviewError({ children }: { children: React.ReactNode }) {
  const state = React.useContext(FormPreviewContext)

  if (state !== "error") return null

  return <p className="text-xs text-rose-600">{children}</p>
}
