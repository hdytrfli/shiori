import { cn } from "@/lib/format"

export const height = {
  control: "h-9.5",
  small: "h-8",
  tiny: "h-7",
} as const

export const square = {
  control: "size-9.5",
  small: "size-8",
} as const

export const radius = {
  control: "rounded-md",
  surface: "rounded-lg",
} as const

export const states = {
  disabled: {
    native: "disabled:border-line disabled:bg-surface-muted disabled:text-ink-muted",
    soft: "pointer-events-none opacity-50",
    data: "data-disabled:border-line data-disabled:bg-surface-muted data-disabled:text-ink-muted",
  },
  selected: "selected:border-ink selected:bg-ink",
  hover: {
    surface: "hover:bg-surface-muted",
    emphasis: "hover:bg-surface-muted hover:text-ink",
  },
  focus: {
    border: "focus-visible:border-subtle",
    surface: "focus-visible:bg-surface-muted",
  },
  readOnly: {
    base: "border-dashed",
    native: "read-only:not-disabled:border-dashed",
  },
  invalid: "border-rose-600",
} as const

const fieldBase = cn(
  "border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted",
  radius.control,
  states.focus.border,
)

export const field = {
  base: fieldBase,
  trigger: "w-full justify-between gap-2 font-normal",
  readOnly: cn("flex w-full items-center", fieldBase, height.control, states.readOnly.base),
} as const

export const surface = {
  panel: cn(radius.surface, "border border-line bg-surface"),
  card: {
    body: "rounded-t-lg border border-b-0 border-line bg-surface",
    footer: cn(radius.surface, "border border-line bg-surface-muted"),
  },
} as const

export const overlay = {
  footer: cn(radius.surface, "border-t border-line bg-surface-muted"),
  actions: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
} as const

export const tone = {
  text: {
    neutral: "text-ink-muted",
    primary: "text-canvas",
    info: "text-sky-500",
    error: "text-rose-600",
    warning: "text-amber-500",
    success: "text-emerald-500",
  },
  surface: {
    neutral: "bg-surface-muted",
    primary: "bg-ink",
    info: "bg-sky-500/15",
    error: "bg-rose-600/15",
    warning: "bg-amber-500/15",
    success: "bg-emerald-500/15",
  },
} as const

export const menu = {
  label: "px-2 py-2 text-xs font-medium tracking-wide text-ink-muted",
  item: cn(
    "relative flex items-center rounded-lg px-2 py-1.5 text-sm font-normal transition-colors outline-none select-none",
    "text-ink",
    states.disabled.data,
    states.focus.surface,
    states.hover.surface,
  ),
  option: cn(
    "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-ink transition",
    states.hover.surface,
  ),
  group: "px-2 py-1 text-xs font-medium text-ink-muted",
  empty: "px-2 py-6 text-center text-xs text-ink-muted",
} as const
