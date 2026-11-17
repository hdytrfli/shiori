import { Router } from "express"

import { getAuthUser, requireAuth } from "@/middleware/auth"
import { LoginSchema, RefreshSchema, SetupSchema } from "@/modules/auth/auth.schema"
import type { AuthService } from "@/modules/auth/auth.service"

export function createAuthRouter(service: AuthService): Router {
  const router = Router()

  router.get("/setup", async (_req, res) => {
    const required = await service.setupRequired()
    res.json({ required })
  })

  router.post("/setup", async (req, res) => {
    const input = SetupSchema.parse(req.body)
    const session = await service.setup(input)
    res.status(201).json(session)
  })

  router.post("/login", async (req, res) => {
    const input = LoginSchema.parse(req.body)
    const session = await service.login(input.email, input.password)
    res.json(session)
  })

  router.post("/refresh", async (req, res) => {
    const input = RefreshSchema.parse(req.body)
    const session = await service.refresh(input.refreshToken)
    res.json(session)
  })

  router.post("/logout", async (req, res) => {
    const input = RefreshSchema.parse(req.body)
    await service.logout(input.refreshToken)
    res.status(204).send()
  })

  router.get("/me", requireAuth, async (_req, res) => {
    const user = getAuthUser(res)
    const profile = await service.me(user.id)
    res.json(profile)
  })

  return router
}
