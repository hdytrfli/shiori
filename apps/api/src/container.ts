import { logger } from "@/config/logger"
import { db } from "@/db/client"
import { EventBus } from "@/events/event-bus"
import { registerHooks } from "@/events/hooks"
import { AuthRepository } from "@/modules/auth/auth.repository"
import { AuthService } from "@/modules/auth/auth.service"
import { BooksRepository } from "@/modules/books/books.repository"
import { BooksService } from "@/modules/books/books.service"
import { LogsRepository } from "@/modules/logs/logs.repository"
import { LogsService } from "@/modules/logs/logs.service"
import { SettingsRepository } from "@/modules/settings/settings.repository"
import { SettingsService } from "@/modules/settings/settings.service"
import { ShortcutsRepository } from "@/modules/shortcuts/shortcuts.repository"
import { ShortcutsService } from "@/modules/shortcuts/shortcuts.service"
import { UsersRepository } from "@/modules/users/users.repository"
import { UsersService } from "@/modules/users/users.service"

export const events = new EventBus(logger)
const logsRepository = new LogsRepository(db)
registerHooks(events, logger, logsRepository)

const authRepository = new AuthRepository(db)
const booksRepository = new BooksRepository(db)
const settingsRepository = new SettingsRepository(db)
const shortcutsRepository = new ShortcutsRepository(db)
const usersRepository = new UsersRepository(db)

export const authService = new AuthService(authRepository)
export const booksService = new BooksService(booksRepository, events)
export const logsService = new LogsService(logsRepository)
export const settingsService = new SettingsService(settingsRepository, events)
export const shortcutsService = new ShortcutsService(shortcutsRepository, events)
export const usersService = new UsersService(usersRepository, events)
