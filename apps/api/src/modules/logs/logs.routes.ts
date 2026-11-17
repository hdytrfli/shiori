import { Router } from "express"

import { requireAdmin, requireAuth } from "@/middleware/auth"
import { LogDeleteSchema, LogQuerySchema } from "@/modules/logs/logs.schema"
import type { LogsService } from "@/modules/logs/logs.service"

export function createLogsRouter(service: LogsService): Router {
  const router = Router()

  router.get("/", requireAuth, requireAdmin, async (req, res) => {
    const query = LogQuerySchema.parse(req.query)
    const result = await service.list({
      level: query.level,
      keyword: query.keyword,
      page: query.page,
      size: query.size,
    })
    res.json(result)
  })

  router.post("/delete", requireAuth, requireAdmin, async (req, res) => {
    const input = LogDeleteSchema.parse(req.body)
    const deleted = await service.delete(input.ids)
    res.json({ ok: true, deleted })
  })

  return router
}
