import { Router } from "express"

import { BadRequestError } from "@/errors/app-error"
import { getAuthUser, requireAdmin, requireAuth } from "@/middleware/auth"
import { CreateUserSchema, UpdateUserSchema } from "@/modules/users/users.schema"
import type { UsersService } from "@/modules/users/users.service"

export function createUsersRouter(service: UsersService): Router {
  const router = Router()

  router.get("/", requireAuth, requireAdmin, async (_req, res) => {
    const users = await service.list()
    res.json(users)
  })

  router.post("/", requireAuth, requireAdmin, async (req, res) => {
    const input = CreateUserSchema.parse(req.body)
    const user = await service.create(input)
    res.status(201).json(user)
  })

  router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
    const id = req.params.id
    if (typeof id !== "string" || id.length === 0) {
      throw new BadRequestError("User id is required")
    }
    const actor = getAuthUser(res)
    await service.delete(id, actor.id)
    res.status(204).send()
  })

  router.patch("/:id", requireAuth, requireAdmin, async (req, res) => {
    const id = req.params.id
    if (typeof id !== "string" || id.length === 0) {
      throw new BadRequestError("User id is required")
    }
    const input = UpdateUserSchema.parse(req.body)
    const user = await service.update(id, input)
    res.json(user)
  })

  return router
}
