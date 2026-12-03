import * as React from "react"

import { ToastContext, type ToastInput } from "@/components/overlays/toast"

export type { ToastInput, ToastTone } from "@/components/overlays/toast"

export function useToast() {
  return React.useContext<(input: ToastInput) => void>(ToastContext)
}
