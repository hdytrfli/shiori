import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]): string {
  const merged = clsx(inputs)
  return twMerge(merged)
}

export function summarizeSelection(labels: string[]): string {
  if (labels.length === 0) return ""
  if (labels.length <= 2) return labels.join(", ")
  return (labels[0] ?? "") + " and " + (labels.length - 1) + " more"
}
