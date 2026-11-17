import type { Logger } from "pino"

import type { EventBus } from "@/events/event-bus"
import { fmt } from "@/lib/utils"
import type { LogsRepository } from "@/modules/logs/logs.repository"

function writeLog(
  repository: LogsRepository,
  events: EventBus,
  level: "INFO" | "WARNING",
  source: string,
  message: string,
  detail: string,
): void {
  void repository.create({ level, source, message, detail }).then(() => {
    events.emit("log.appended", {})
  })
}

export function registerHooks(events: EventBus, logger: Logger, logs: LogsRepository): void {
  events.on("book.created", ({ book }) => {
    logger.info({ bookId: book.id, title: book.title }, "book.created")
    const detail = fmt("Book #%s · %s", book.id, book.title)
    writeLog(logs, events, "INFO", "books", "Book created", detail)
  })

  events.on("book.updated", ({ book }) => {
    logger.info({ bookId: book.id, status: book.status }, "book.updated")
    const detail = fmt("Book #%s · %s", book.id, book.status)
    writeLog(logs, events, "INFO", "books", "Book updated", detail)
  })

  events.on("book.deleted", ({ id }) => {
    logger.info({ bookId: id }, "book.deleted")
    const detail = fmt("Book #%s", id)
    writeLog(logs, events, "WARNING", "books", "Book deleted", detail)
  })

  events.on("settings.updated", ({ settings }) => {
    logger.info({ libraryName: settings.libraryName }, "settings.updated")
    const detail = fmt("Library name: %s", settings.libraryName)
    writeLog(logs, events, "INFO", "settings", "Settings updated", detail)
  })

  events.on("user.created", ({ user }) => {
    logger.info({ userId: user.id, role: user.role }, "user.created")
    const detail = fmt("%s · %s", user.email, user.role)
    writeLog(logs, events, "INFO", "users", "User created", detail)
  })

  events.on("user.updated", ({ user }) => {
    logger.info({ userId: user.id, role: user.role }, "user.updated")
    const detail = fmt("%s · %s", user.email, user.role)
    writeLog(logs, events, "INFO", "users", "User updated", detail)
  })

  events.on("user.deleted", ({ user }) => {
    logger.info({ userId: user.id }, "user.deleted")
    const detail = fmt("%s · %s", user.email, user.role)
    writeLog(logs, events, "WARNING", "users", "User deleted", detail)
  })

  events.on("shortcut.updated", ({ shortcutCount }) => {
    const detail = fmt("%d shortcuts configured", shortcutCount)
    writeLog(logs, events, "INFO", "shortcuts", "Shortcuts changed", detail)
  })
}
