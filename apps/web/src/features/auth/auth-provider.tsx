import type { SetupInput, User } from "@shiori/shared"
import * as React from "react"
import { Navigate } from "react-router-dom"

import { ForbiddenPage } from "@/features/errors/forbidden-page"
import { AuthContext, useAuth, type AuthContextValue, type AuthStatus } from "@/hooks/use-auth"
import { api } from "@/lib/api"
import { tokenStore } from "@/lib/token-store"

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
      const refreshToken = tokenStore.getRefresh()
      if (!accessToken && !refreshToken) {
        const next = await resolveAnonymousStatus()
        if (!cancelled) setStatus(next)
        return
      }
      try {
        const current = await api.auth.me()
        if (!cancelled) {
          setUser(current)
          setStatus("authenticated")
        }
      } catch {
        tokenStore.clear()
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
  if (status === "loading") {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-ink-muted">Loading…</div>
    )
  }
  if (status === "setup") return <Navigate to="/register" replace />
  if (status === "anonymous") return <Navigate to="/login" replace />
  return children
}

export function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  if (user?.role !== "admin") return <ForbiddenPage />
  return children
}
