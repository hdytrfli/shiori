import type { SetupInput, User } from "@shiori/shared"
import * as React from "react"

export type AuthStatus = "loading" | "setup" | "authenticated" | "anonymous"

export interface AuthContextValue {
  user: User | null
  status: AuthStatus
  login: (email: string, password: string) => Promise<void>
  setup: (input: SetupInput) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = React.createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const context = React.useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}
