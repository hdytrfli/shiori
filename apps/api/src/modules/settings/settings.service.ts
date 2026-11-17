import { DATE_FORMATS, DEFAULT_SETTINGS, type AppSettings, type DateFormat } from "@shiori/shared"

import type { EventBus } from "@/events/event-bus"
import { SettingsRepository } from "@/modules/settings/settings.repository"

function toInt(value: string | undefined, fallback: number): number {
  if (value === undefined) return fallback
  const parsed = Number.parseInt(value, 10)
  const isInvalid = Number.isNaN(parsed)
  if (isInvalid) return fallback
  return parsed
}

function isDateFormat(value: string | undefined): value is DateFormat {
  if (!value) return false
  return (DATE_FORMATS as readonly string[]).includes(value)
}

export class SettingsService {
  constructor(
    private readonly repository: SettingsRepository,
    private readonly events: EventBus,
  ) {}

  async get(): Promise<AppSettings> {
    const values = await this.repository.getAll()
    const storedDateFormat = values.dateFormat ?? ""
    return {
      libraryName: values.libraryName ?? DEFAULT_SETTINGS.libraryName,
      defaultPageSize: toInt(values.defaultPageSize, DEFAULT_SETTINGS.defaultPageSize),
      borrowLimit: toInt(values.borrowLimit, DEFAULT_SETTINGS.borrowLimit),
      dateFormat: isDateFormat(storedDateFormat) ? storedDateFormat : DEFAULT_SETTINGS.dateFormat,
    }
  }

  async update(input: AppSettings): Promise<AppSettings> {
    await this.repository.setMany({
      libraryName: input.libraryName,
      defaultPageSize: String(input.defaultPageSize),
      borrowLimit: String(input.borrowLimit),
      dateFormat: input.dateFormat,
    })
    const settings = await this.get()
    this.events.emit("settings.updated", { settings })
    return settings
  }
}
