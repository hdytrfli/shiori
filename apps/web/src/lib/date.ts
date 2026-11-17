import type { DateFormat } from "@shiori/shared"

interface DatePreset {
  locale: string
  timeLocale: string
  options: Intl.DateTimeFormatOptions
}

const presets: Record<DateFormat, DatePreset> = {
  mdy: {
    locale: "en-US",
    timeLocale: "en-US",
    options: { month: "2-digit", day: "2-digit", year: "numeric" },
  },
  dmy: {
    locale: "en-GB",
    timeLocale: "en-GB",
    options: { day: "2-digit", month: "2-digit", year: "numeric" },
  },
  ymd: {
    locale: "sv-SE",
    timeLocale: "en-GB",
    options: { year: "numeric", month: "2-digit", day: "2-digit" },
  },
  medium: {
    locale: "en-US",
    timeLocale: "en-US",
    options: { month: "short", day: "numeric", year: "numeric" },
  },
  long: {
    locale: "en-US",
    timeLocale: "en-US",
    options: { month: "long", day: "numeric", year: "numeric" },
  },
}

function toDate(value: string | Date): Date | null {
  const date = typeof value === "string" ? new Date(value) : value
  const time = date.getTime()
  const isInvalid = Number.isNaN(time)
  if (isInvalid) return null
  return date
}

export function formatDate(value: string | Date, format: DateFormat = "medium"): string {
  const date = toDate(value)
  if (!date) return "—"
  const preset = presets[format] ?? presets.medium
  return new Intl.DateTimeFormat(preset.locale, preset.options).format(date)
}

export function formatDateTime(value: string | Date, format: DateFormat = "medium"): string {
  const date = toDate(value)
  if (!date) return "—"
  const preset = presets[format] ?? presets.medium
  const dateText = new Intl.DateTimeFormat(preset.locale, preset.options).format(date)
  const timeText = new Intl.DateTimeFormat(preset.timeLocale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date)
  return dateText + " · " + timeText
}
