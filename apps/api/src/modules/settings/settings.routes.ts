import { Router } from "express"

import { requireAdmin, requireAuth } from "@/middleware/auth"
import { SettingsSchema } from "@/modules/settings/settings.schema"
import type { SettingsService } from "@/modules/settings/settings.service"

export function createSettingsRouter(service: SettingsService): Router {
  const router = Router()

  router.get("/", requireAuth, async (_req, res) => {
    const settings = await service.get()
    res.json(settings)
  })

  router.put("/", requireAuth, requireAdmin, async (req, res) => {
    const input = SettingsSchema.parse(req.body)
    const settings = await service.update(input)
    res.json(settings)
  })

  return router
}
