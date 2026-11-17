import type { AppSettings, Book, User } from "./types"

export const SERVER_EVENTS = [
  "book.created",
  "book.updated",
  "book.deleted",
  "settings.updated",
  "user.created",
  "user.updated",
  "user.deleted",
  "shortcut.updated",
  "log.appended",
] as const

export interface ServerEventMap {
  "book.created": { book: Book }
  "book.updated": { book: Book }
  "book.deleted": { id: string }
  "settings.updated": { settings: AppSettings }
  "user.created": { user: User }
  "user.updated": { user: User }
  "user.deleted": { user: User }
  "shortcut.updated": { shortcutCount: number }
  "log.appended": Record<string, never>
}

export type ServerEventName = (typeof SERVER_EVENTS)[number]

export type ServerEvent = {
  [Name in ServerEventName]: {
    event: Name
    data: ServerEventMap[Name]
  }
}[ServerEventName]
