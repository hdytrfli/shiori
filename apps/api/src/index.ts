import { createServer } from "node:http"

import { createApp } from "@/app"
import { env } from "@/config/env"
import { logger } from "@/config/logger"
import { libsql } from "@/db/client"
import { seed } from "@/db/seed"

async function main(): Promise<void> {
  await seed()

  const app = createApp()
  const server = createServer(app)

  server.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, "Shiori API listening")
  })

  const shutdown = (signal: string) => {
    logger.info({ signal }, "Shutting down")
    server.close(() => {
      void libsql.close()
      process.exit(0)
    })
  }

  process.on("SIGINT", () => {
    return shutdown("SIGINT")
  })
  process.on("SIGTERM", () => {
    return shutdown("SIGTERM")
  })
}

void main().catch((error: unknown) => {
  logger.error({ error }, "Fatal startup error")
  process.exit(1)
})
