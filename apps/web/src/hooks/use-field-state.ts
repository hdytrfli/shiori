import * as React from "react"

import { FieldContext, type FieldState } from "@/components/forms/field"

export function useFieldState(): FieldState | null {
  return React.useContext(FieldContext)
}
