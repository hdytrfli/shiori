import {
  API_ROUTES,
  type AppSettings,
  type AuthSession,
  type Book,
  type BookListQuery,
  type BookStats,
  type BookTrendPoint,
  type CreateBookInput,
  type CreateUserInput,
  type LogRow,
  type Paginated,
  type SetupInput,
  type Shortcut,
  type UpdateBookInput,
  type UpdateUserInput,
  type User,
} from "@shiori/shared"

import { http } from "@/lib/http"
import { tokenStore } from "@/lib/token-store"

export const api = {
  auth: {
    setupStatus: async (): Promise<{ required: boolean }> => {
      const response = await http.get<{ required: boolean }>(API_ROUTES.auth.setup)
      return response.data
    },
    setup: async (input: SetupInput): Promise<AuthSession> => {
      const response = await http.post<AuthSession>(API_ROUTES.auth.setup, input)
      tokenStore.set(response.data.accessToken, response.data.refreshToken)
      return response.data
    },
    login: async (email: string, password: string): Promise<AuthSession> => {
      const response = await http.post<AuthSession>(API_ROUTES.auth.login, { email, password })
      tokenStore.set(response.data.accessToken, response.data.refreshToken)
      return response.data
    },
    me: async (): Promise<User> => {
      const response = await http.get<User>(API_ROUTES.auth.me)
      return response.data
    },
    logout: async (): Promise<void> => {
      const refreshToken = tokenStore.getRefresh()
      try {
        if (refreshToken) await http.post(API_ROUTES.auth.logout, { refreshToken })
      } finally {
        tokenStore.clear()
      }
    },
  },
  books: {
    page: async (query: BookListQuery): Promise<Paginated<Book>> => {
      const response = await http.get<Paginated<Book>>(API_ROUTES.books.page, {
        params: {
          keyword: query.keyword,
          status: query.status.length > 0 ? query.status.join(",") : "all",
          sort: query.sort,
          direction: query.direction,
          page: query.page,
          size: query.size,
        },
      })
      return response.data
    },
    create: async (input: CreateBookInput): Promise<Book> => {
      const response = await http.post<Book>(API_ROUTES.books.root, input)
      return response.data
    },
    update: async (id: string, input: UpdateBookInput): Promise<Book> => {
      const response = await http.patch<Book>(API_ROUTES.books.root + "/" + id, input)
      return response.data
    },
    delete: async (id: string): Promise<void> => {
      await http.delete(API_ROUTES.books.root + "/" + id)
    },
    stats: async (): Promise<BookStats> => {
      const response = await http.get<BookStats>(API_ROUTES.books.root + "/stats")
      return response.data
    },
    trend: async (days = 14): Promise<BookTrendPoint[]> => {
      const response = await http.get<BookTrendPoint[]>(API_ROUTES.books.root + "/trend", {
        params: { days },
      })
      return response.data
    },
  },
  users: {
    list: async (): Promise<User[]> => {
      const response = await http.get<User[]>(API_ROUTES.users)
      return response.data
    },
    create: async (input: CreateUserInput): Promise<User> => {
      const response = await http.post<User>(API_ROUTES.users, input)
      return response.data
    },
    update: async (id: string, input: UpdateUserInput): Promise<User> => {
      const response = await http.patch<User>(API_ROUTES.users + "/" + id, input)
      return response.data
    },
    delete: async (id: string): Promise<void> => {
      await http.delete(API_ROUTES.users + "/" + id)
    },
  },
  settings: {
    get: async (): Promise<AppSettings> => {
      const response = await http.get<AppSettings>(API_ROUTES.settings)
      return response.data
    },
    update: async (input: AppSettings): Promise<AppSettings> => {
      const response = await http.put<AppSettings>(API_ROUTES.settings, input)
      return response.data
    },
  },
  shortcuts: {
    list: async (): Promise<Shortcut[]> => {
      const response = await http.get<Shortcut[]>(API_ROUTES.shortcuts)
      return response.data
    },
    create: async (input: {
      title: string
      url: string
      adminOnly: boolean
    }): Promise<Shortcut> => {
      const response = await http.post<Shortcut>(API_ROUTES.shortcuts, input)
      return response.data
    },
    update: async (
      id: string,
      input: { title: string; url: string; adminOnly: boolean },
    ): Promise<Shortcut> => {
      const response = await http.patch<Shortcut>(API_ROUTES.shortcuts + "/" + id, input)
      return response.data
    },
    delete: async (id: string): Promise<void> => {
      await http.delete(API_ROUTES.shortcuts + "/" + id)
    },
  },
  logs: {
    list: async (params: {
      level: string[]
      keyword: string
      page: number
      size: number
    }): Promise<Paginated<LogRow>> => {
      const response = await http.get<Paginated<LogRow>>(API_ROUTES.logs, {
        params: {
          keyword: params.keyword,
          level: params.level.length > 0 ? params.level.join(",") : "all",
          page: params.page,
          size: params.size,
        },
      })
      return response.data
    },
    delete: async (ids: number[]): Promise<{ deleted: number }> => {
      const response = await http.post<{ deleted: number }>(API_ROUTES.logs + "/delete", { ids })
      return response.data
    },
  },
}
