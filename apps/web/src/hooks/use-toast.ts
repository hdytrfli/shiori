import * as React from "react"

export type ToastTone = "success" | "warning" | "error" | "info"

export interface ToastInput {
  title: string
  description: string
  tone?: ToastTone
}

export const ToastContext = React.createContext<(input: ToastInput) => void>(() => {})

export function useToast() {
  return React.useContext(ToastContext)
}
