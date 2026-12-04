import { Router } from "express"

import { UnauthorizedError } from "@/errors/app-error"
import { getAuthUser, requireAuth } from "@/middleware/auth"
import { clearRefreshCookie, getRefreshCookie, setRefreshCookie } from "@/modules/auth/auth.cookie"
import { LoginSchema, SetupSchema } from "@/modules/auth/auth.schema"
import type { AuthService } from "@/modules/auth/auth.service"

export function createAuthRouter(service: AuthService): Router {
  const router = Router()

  router.get("/setup", async (_req, res) => {
    const required = await service.setupRequired()
    res.json({ required })
  })

  router.post("/setup", async (req, res) => {
    const input = SetupSchema.parse(req.body)
    const { refreshToken, ...session } = await service.setup(input)
    setRefreshCookie(req, res, refreshToken)
    res.status(201).json(session)
  })

  router.post("/login", async (req, res) => {
    const input = LoginSchema.parse(req.body)
    const { refreshToken, ...session } = await service.login(input.email, input.password)
    setRefreshCookie(req, res, refreshToken)
    res.json(session)
  })

  router.post("/refresh", async (req, res) => {
    const refreshToken = getRefreshCookie(req)
    if (!refreshToken) throw new UnauthorizedError("Missing refresh token")

    try {
      const { refreshToken: nextToken, ...session } = await service.refresh(refreshToken)
      setRefreshCookie(req, res, nextToken)
      res.json(session)
    } catch (error) {
      clearRefreshCookie(req, res)
      throw error
    }
  })

  router.post("/logout", async (req, res) => {
    const refreshToken = getRefreshCookie(req)
    if (refreshToken) await service.logout(refreshToken)
    clearRefreshCookie(req, res)
    res.status(204).send()
  })

  router.get("/me", requireAuth, async (_req, res) => {
    const user = getAuthUser(res)
    const profile = await service.me(user.id)
    res.json(profile)
  })

  return router
}
