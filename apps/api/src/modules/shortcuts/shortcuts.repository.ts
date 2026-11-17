import { randomUUID } from "node:crypto"

import type { Shortcut } from "@shiori/shared"
import { eq } from "drizzle-orm"

import type { Database } from "@/db/client"
import { shortcuts } from "@/db/schema"
import { nowIso } from "@/lib/utils"

function toShortcut(row: typeof shortcuts.$inferSelect): Shortcut {
  return {
    id: row.id,
    title: row.title,
    url: row.url,
    adminOnly: row.adminOnly,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export class ShortcutsRepository {
  constructor(private readonly db: Database) {}

  async list(): Promise<Shortcut[]> {
    const rows = await this.db.query.shortcuts.findMany({ orderBy: shortcuts.createdAt })
    return rows.map(toShortcut)
  }

  async findById(id: string): Promise<Shortcut | null> {
    const row = await this.db.query.shortcuts.findFirst({ where: eq(shortcuts.id, id) })
    return row ? toShortcut(row) : null
  }

  async create(title: string, url: string, adminOnly: boolean): Promise<Shortcut> {
    const timestamp = nowIso()
    const row = {
      id: randomUUID(),
      title,
      url,
      adminOnly,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    await this.db.insert(shortcuts).values(row)
    return toShortcut(row)
  }

  async update(
    id: string,
    title: string,
    url: string,
    adminOnly: boolean,
  ): Promise<Shortcut | null> {
    const existing = await this.findById(id)
    if (!existing) return null
    const updatedAt = nowIso()
    await this.db
      .update(shortcuts)
      .set({ title, url, adminOnly, updatedAt })
      .where(eq(shortcuts.id, id))
    return { ...existing, title, url, adminOnly, updatedAt }
  }

  async delete(id: string): Promise<boolean> {
    const existing = await this.findById(id)
    if (!existing) return false
    await this.db.delete(shortcuts).where(eq(shortcuts.id, id))
    return true
  }
}
