import { API_ROUTES, type AuthSession } from "@shiori/shared"
import { create, type AxiosError, type InternalAxiosRequestConfig } from "axios"

import { tokenStore } from "@/lib/token-store"

const API_BASE = import.meta.env.VITE_API_URL ?? ""

export const http = create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
})

http.interceptors.request.use((config) => {
  const token = tokenStore.getAccess()
  if (token) config.headers.set("Authorization", "Bearer " + token)
  return config
})

let refreshPromise: Promise<AuthSession> | null = null

const refreshClient = create({
  headers: { "Content-Type": "application/json" },
})

async function performRefresh(): Promise<AuthSession> {
  const refreshToken = tokenStore.getRefresh()
  if (!refreshToken) throw new Error("No refresh token available")
  const response = await refreshClient.post<AuthSession>(API_BASE + API_ROUTES.auth.refresh, {
    refreshToken,
  })
  tokenStore.set(response.data.accessToken, response.data.refreshToken)
  return response.data
}

export function refreshSession(): Promise<AuthSession> {
  if (!refreshPromise) {
    refreshPromise = performRefresh().finally(() => {
      refreshPromise = null
    })
  }
  return refreshPromise
}

const retriedRequests = new WeakSet<InternalAxiosRequestConfig>()

http.interceptors.response.use(
  (response) => {
    return response
  },
  async (error: AxiosError) => {
    const config = error.config
    const status = error.response?.status
    const url = config?.url ?? ""
    const skipRefresh =
      url.includes(API_ROUTES.auth.refresh) ||
      url.includes(API_ROUTES.auth.setup) ||
      url.includes(API_ROUTES.auth.login) ||
      url.includes(API_ROUTES.auth.logout)

    if (status !== 401 || !config || retriedRequests.has(config) || skipRefresh) {
      return Promise.reject(error)
    }

    retriedRequests.add(config)
    try {
      const session = await refreshSession()
      config.headers.set("Authorization", "Bearer " + session.accessToken)
      return http(config)
    } catch (refreshError) {
      tokenStore.clear()
      window.dispatchEvent(new Event("shiori:auth-expired"))
      return Promise.reject(refreshError)
    }
  },
)
