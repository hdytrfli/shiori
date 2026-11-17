import { sql } from "drizzle-orm"

import type { Database } from "@/db/client"
import { settings } from "@/db/schema"
import { nowIso } from "@/lib/utils"

export class SettingsRepository {
  constructor(private readonly db: Database) {}

  async getAll(): Promise<Record<string, string>> {
    const rows = await this.db.query.settings.findMany()
    const entries = rows.map((row) => {
      return [row.key, row.value]
    })
    return Object.fromEntries(entries)
  }

  async setMany(values: Record<string, string>): Promise<void> {
    const timestamp = nowIso()
    for (const [key, value] of Object.entries(values)) {
      await this.db
        .insert(settings)
        .values({ key, value, updatedAt: timestamp })
        .onConflictDoUpdate({
          target: settings.key,
          set: { value: sql`excluded.value`, updatedAt: timestamp },
        })
    }
  }
}
