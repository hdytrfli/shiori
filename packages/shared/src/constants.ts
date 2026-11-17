import type { AppSettings, BookSort, BookStatus, DateFormat, LogLevel } from "./types"

export const ROLES = ["admin", "member"] as const

export const BOOK_STATUSES = ["available", "borrowed", "lost", "archived"] as const

export const BOOK_STATUS_LABELS: Record<BookStatus, string> = {
  available: "Available",
  borrowed: "Borrowed",
  lost: "Lost",
  archived: "Archived",
}

export const BOOK_SORTS: readonly BookSort[] = [
  "title",
  "author",
  "status",
  "publishedYear",
  "rating",
  "createdAt",
  "updatedAt",
]

export const LOG_LEVELS = ["DEBUG", "INFO", "WARNING", "ERROR"] as const

export const LOG_LEVEL_LABELS: Record<LogLevel, string> = {
  DEBUG: "Debug",
  INFO: "Info",
  WARNING: "Warning",
  ERROR: "Error",
}

export const SORT_DIRECTIONS = ["asc", "desc"] as const

export const DEFAULT_PAGE_SIZE = 10

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const

export const DATE_FORMATS = ["mdy", "dmy", "ymd", "medium", "long"] as const

export const DATE_FORMAT_LABELS: Record<DateFormat, string> = {
  mdy: "MM/DD/YYYY",
  dmy: "DD/MM/YYYY",
  ymd: "YYYY-MM-DD",
  medium: "MMM D, YYYY",
  long: "MMMM D, YYYY",
}

export const DEFAULT_SETTINGS: AppSettings = {
  libraryName: "Shiori Library",
  defaultPageSize: DEFAULT_PAGE_SIZE,
  borrowLimit: 3,
  dateFormat: "medium",
}

export const API_VERSION = "v1"
export const API_PREFIX = "/api/" + API_VERSION

export const API_ROUTES = {
  health: "/api/health",
  auth: {
    setup: API_PREFIX + "/auth/setup",
    login: API_PREFIX + "/auth/login",
    refresh: API_PREFIX + "/auth/refresh",
    logout: API_PREFIX + "/auth/logout",
    me: API_PREFIX + "/auth/me",
  },
  books: {
    page: API_PREFIX + "/books/page",
    root: API_PREFIX + "/books",
  },
  users: API_PREFIX + "/users",
  settings: API_PREFIX + "/settings",
  shortcuts: API_PREFIX + "/shortcuts",
  logs: API_PREFIX + "/logs",
  events: API_PREFIX + "/events",
} as const
