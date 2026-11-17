import type { LogLevel, LogRow } from "@shiori/shared"
import { and, desc, inArray, like, or, sql, type SQL } from "drizzle-orm"

import type { Database } from "@/db/client"
import { logs, type LogRow as LogDbRow } from "@/db/schema"
import { fmt, nowIso } from "@/lib/utils"

function toLog(row: LogDbRow): LogRow {
  return {
    id: row.id,
    createdAt: row.createdAt,
    level: row.level,
    source: row.source,
    message: row.message,
    detail: row.detail,
    actor: row.actor,
    context: row.context,
  }
}

export interface LogQuery {
  level: LogLevel[]
  keyword: string
  page: number
  size: number
}

export class LogsRepository {
  constructor(private readonly db: Database) {}

  async create(input: {
    level: LogLevel
    source: string
    message: string
    detail?: string
    actor?: string
    context?: string
  }): Promise<void> {
    await this.db.insert(logs).values({
      createdAt: nowIso(),
      level: input.level,
      source: input.source,
      message: input.message,
      detail: input.detail,
      actor: input.actor,
      context: input.context,
    })
  }

  async list(query: LogQuery): Promise<{ items: LogRow[]; total: number }> {
    const clauses: SQL[] = []
    if (query.level.length > 0) clauses.push(inArray(logs.level, query.level))
    if (query.keyword) {
      const term = query.keyword.trim().toLowerCase()
      const pattern = fmt("%%%s%%", term)
      const search = or(
        like(sql`lower(${logs.message})`, pattern),
        like(sql`lower(${logs.source})`, pattern),
        like(sql`lower(coalesce(${logs.actor}, ''))`, pattern),
      )
      if (search) clauses.push(search)
    }
    const where = clauses.length > 0 ? and(...clauses) : undefined
    const total = await this.db.$count(logs, where)
    const offset = Math.max(0, (query.page - 1) * query.size)
    const rows = await this.db.query.logs.findMany({
      where,
      orderBy: desc(logs.id),
      limit: query.size,
      offset,
    })
    return { items: rows.map(toLog), total }
  }

  async delete(ids: number[]): Promise<number> {
    if (ids.length === 0) return 0
    const result = await this.db.delete(logs).where(inArray(logs.id, ids))
    return result.rowsAffected
  }
}
