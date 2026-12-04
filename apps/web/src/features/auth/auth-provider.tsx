import type { SetupInput, User } from "@shiori/shared"
import * as React from "react"
import { Navigate } from "react-router-dom"

import { LoadingPage } from "@/components/layout/loading-page"
import { AuthContext, useAuth, type AuthContextValue, type AuthStatus } from "@/hooks/use-auth"
import { api } from "@/lib/api"
import { refreshSession } from "@/lib/http"
import { tokenStore } from "@/lib/token-store"
import { ForbiddenPage } from "@/pages/errors/forbidden"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null)
  const [status, setStatus] = React.useState<AuthStatus>("loading")

  React.useEffect(() => {
    let cancelled = false

    async function resolveAnonymousStatus(): Promise<AuthStatus> {
      try {
        const result = await api.auth.setupStatus()
        return result.required ? "setup" : "anonymous"
      } catch {
        return "anonymous"
      }
    }

    async function bootstrap() {
      const accessToken = tokenStore.getAccess()

      if (accessToken) {
        try {
          const current = await api.auth.me()
          if (!cancelled) {
            setUser(current)
            setStatus("authenticated")
          }
          return
        } catch {
          tokenStore.clear()
        }
      }

      try {
        const session = await refreshSession()
        if (!cancelled) {
          setUser(session.user)
          setStatus("authenticated")
        }
        return
      } catch {
        const next = await resolveAnonymousStatus()
        if (!cancelled) {
          setUser(null)
          setStatus(next)
        }
      }
    }

    void bootstrap()
    return () => {
      cancelled = true
    }
  }, [])

  React.useEffect(() => {
    const expire = () => {
      setUser(null)
      setStatus("anonymous")
    }
    window.addEventListener("shiori:auth-expired", expire)
    return () => {
      return window.removeEventListener("shiori:auth-expired", expire)
    }
  }, [])

  const value = React.useMemo<AuthContextValue>(() => {
    return {
      user,
      status,
      login: async (email, password) => {
        const session = await api.auth.login(email, password)
        setUser(session.user)
        setStatus("authenticated")
      },
      setup: async (input: SetupInput) => {
        const session = await api.auth.setup(input)
        setUser(session.user)
        setStatus("authenticated")
      },
      logout: async () => {
        try {
          await api.auth.logout()
        } finally {
          setUser(null)
          setStatus("anonymous")
        }
      },
    }
  }, [user, status])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { status } = useAuth()
  if (status === "loading") return <LoadingPage title="Checking your session…" />
  if (status === "setup") return <Navigate to="/register" replace />
  if (status === "anonymous") return <Navigate to="/login" replace />
  return children
}

export function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  if (user?.role !== "admin") return <ForbiddenPage />
  return children
}
