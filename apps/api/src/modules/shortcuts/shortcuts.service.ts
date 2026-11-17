import type { Shortcut } from "@shiori/shared"

import { NotFoundError } from "@/errors/app-error"
import type { EventBus } from "@/events/event-bus"
import { ShortcutsRepository } from "@/modules/shortcuts/shortcuts.repository"

export class ShortcutsService {
  constructor(
    private readonly repository: ShortcutsRepository,
    private readonly events: EventBus,
  ) {}

  list(): Promise<Shortcut[]> {
    return this.repository.list()
  }

  async create(title: string, url: string, adminOnly: boolean): Promise<Shortcut> {
    const shortcut = await this.repository.create(title, url, adminOnly)
    this.events.emit("shortcut.updated", { shortcutCount: (await this.repository.list()).length })
    return shortcut
  }

  async update(id: string, title: string, url: string, adminOnly: boolean): Promise<Shortcut> {
    const shortcut = await this.repository.update(id, title, url, adminOnly)
    if (!shortcut) throw new NotFoundError("Shortcut not found")
    this.events.emit("shortcut.updated", { shortcutCount: (await this.repository.list()).length })
    return shortcut
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.repository.delete(id)
    if (!deleted) throw new NotFoundError("Shortcut not found")
    this.events.emit("shortcut.updated", { shortcutCount: (await this.repository.list()).length })
  }
}
