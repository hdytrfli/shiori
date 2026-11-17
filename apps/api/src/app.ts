import { existsSync } from "node:fs"
import path from "node:path"

import { API_PREFIX, API_ROUTES } from "@shiori/shared"
import cors from "cors"
import express, { type Express } from "express"
import helmet from "helmet"
import pinoHttp from "pino-http"

import { env } from "@/config/env"
import { logger } from "@/config/logger"
import { errorHandler, notFoundHandler } from "@/errors/error-handler"
import { workspaceRoot } from "@/lib/utils"
import { createApiRouter } from "@/router"

export function createApp(): Express {
  const app = express()

  app.use(helmet({ contentSecurityPolicy: false }))
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((origin) => {
        return origin.trim()
      }),
      credentials: true,
    }),
  )
  app.use(express.json({ limit: "1mb" }))
  app.use(pinoHttp({ logger }))

  app.get(API_ROUTES.health, (_req, res) => {
    res.json({ ok: true })
  })

  app.use(API_PREFIX, createApiRouter())
  app.use("/api", notFoundHandler)

  const isAbsoluteWebDist = path.isAbsolute(env.WEB_DIST)
  const webDist = isAbsoluteWebDist ? env.WEB_DIST : path.resolve(workspaceRoot, env.WEB_DIST)
  const hasWebDist = existsSync(webDist)

  if (hasWebDist) {
    const indexPath = path.join(webDist, "index.html")
    app.use(express.static(webDist))
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(indexPath)
    })
  }

  app.use(errorHandler)
  return app
}
