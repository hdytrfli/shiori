import { Router } from "express"

import {
  authService,
  booksService,
  events,
  logsService,
  settingsService,
  shortcutsService,
  usersService,
} from "@/container"
import { createEventsRouter } from "@/events/events.routes"
import { createAuthRouter } from "@/modules/auth/auth.routes"
import { createBooksRouter } from "@/modules/books/books.routes"
import { createLogsRouter } from "@/modules/logs/logs.routes"
import { createSettingsRouter } from "@/modules/settings/settings.routes"
import { createShortcutsRouter } from "@/modules/shortcuts/shortcuts.routes"
import { createUsersRouter } from "@/modules/users/users.routes"

export function createApiRouter(): Router {
  const router = Router()

  router.use("/auth", createAuthRouter(authService))
  router.use("/books", createBooksRouter(booksService))
  router.use("/users", createUsersRouter(usersService))
  router.use("/settings", createSettingsRouter(settingsService))
  router.use("/shortcuts", createShortcutsRouter(shortcutsService))
  router.use("/logs", createLogsRouter(logsService))
  router.use("/events", createEventsRouter(events))

  return router
}
