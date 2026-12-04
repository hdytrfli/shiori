export type Role = "admin" | "member"

export type BookStatus = "available" | "borrowed" | "lost" | "archived"

export type SortDirection = "asc" | "desc"

export type BookSort =
  | "title"
  | "author"
  | "status"
  | "publishedYear"
  | "rating"
  | "createdAt"
  | "updatedAt"

export interface AuthUser {
  id: string
  email: string
  name: string
  role: Role
}

export interface User {
  id: string
  email: string
  name: string
  role: Role
  createdAt: string
  updatedAt: string
}

export interface Book {
  id: string
  title: string
  author: string
  isbn: string | null
  status: BookStatus
  publishedYear: number | null
  rating: number
  createdBy: string | null
  createdAt: string
  updatedAt: string
}

export type DateFormat = "mdy" | "dmy" | "ymd" | "medium" | "long"

export interface AppSettings {
  libraryName: string
  defaultPageSize: number
  borrowLimit: number
  dateFormat: DateFormat
}

export interface AuthSession {
  accessToken: string
  user: User
}

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  pages: number
}

export interface PaginationParams {
  keyword: string
  page: number
  size: number
}

export interface BookTrendPoint {
  date: string
  created: number
  updated: number
}

export interface BookStats {
  total: number
  available: number
  borrowed: number
  lost: number
  archived: number
  overdue: number
}

export interface Shortcut {
  id: string
  title: string
  url: string
  adminOnly: boolean
  createdAt: string
  updatedAt: string
}

export type LogLevel = "DEBUG" | "INFO" | "WARNING" | "ERROR"

export interface LogRow {
  id: number
  createdAt: string
  level: LogLevel
  source: string
  message: string
  detail: string | null
  actor: string | null
  context: string | null
}

export interface BookListQuery {
  keyword: string
  status: BookStatus[]
  sort: BookSort | "none"
  direction: SortDirection
  page: number
  size: number
}

export interface LoginInput {
  email: string
  password: string
}

export interface SetupInput {
  name: string
  email: string
  password: string
}

export interface CreateBookInput {
  title: string
  author: string
  isbn: string | null
  status: BookStatus
  publishedYear: number | null
  rating: number
}

export type UpdateBookInput = Partial<CreateBookInput>

export interface CreateUserInput {
  email: string
  name: string
  password: string
  role: Role
}

export interface UpdateUserInput {
  email?: string
  name?: string
  password?: string
  role?: Role
}

export interface ApiErrorBody {
  error: {
    code: string
    message: string
    details?: unknown
  }
}
