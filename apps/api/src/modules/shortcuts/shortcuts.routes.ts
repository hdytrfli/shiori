import { Router } from "express"

import { BadRequestError } from "@/errors/app-error"
import { requireAdmin, requireAuth } from "@/middleware/auth"
import { ShortcutSchema } from "@/modules/shortcuts/shortcuts.schema"
import type { ShortcutsService } from "@/modules/shortcuts/shortcuts.service"

export function createShortcutsRouter(service: ShortcutsService): Router {
  const router = Router()

  router.get("/", requireAuth, async (_req, res) => {
    const shortcuts = await service.list()
    res.json(shortcuts)
  })

  router.post("/", requireAuth, requireAdmin, async (req, res) => {
    const input = ShortcutSchema.parse(req.body)
    const shortcut = await service.create(input.title, input.url, input.adminOnly)
    res.status(201).json(shortcut)
  })

  router.patch("/:id", requireAuth, requireAdmin, async (req, res) => {
    const id = req.params.id
    if (typeof id !== "string" || id.length === 0) {
      throw new BadRequestError("Shortcut id is required")
    }
    const input = ShortcutSchema.parse(req.body)
    const shortcut = await service.update(id, input.title, input.url, input.adminOnly)
    res.json(shortcut)
  })

  router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
    const id = req.params.id
    if (typeof id !== "string" || id.length === 0) {
      throw new BadRequestError("Shortcut id is required")
    }
    await service.delete(id)
    res.status(204).send()
  })

  return router
}
