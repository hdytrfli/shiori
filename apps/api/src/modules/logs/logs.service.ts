import type { LogRow } from "@shiori/shared"

import { LogsRepository, type LogQuery } from "@/modules/logs/logs.repository"

export class LogsService {
  constructor(private readonly repository: LogsRepository) {}

  async list(
    query: LogQuery,
  ): Promise<{ items: LogRow[]; total: number; page: number; pageSize: number; pages: number }> {
    const result = await this.repository.list(query)
    return {
      items: result.items,
      total: result.total,
      page: query.page,
      pageSize: query.size,
      pages: Math.max(1, Math.ceil(result.total / query.size)),
    }
  }

  delete(ids: number[]): Promise<number> {
    return this.repository.delete(ids)
  }
}
