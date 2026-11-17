import { Loader, PlantPot } from "lucide-react"
import * as React from "react"
import { Navigate, useNavigate } from "react-router-dom"

import { AuthLayout } from "@/components/layout/auth-layout"
import { Alert, Button, Field, Input } from "@/components/ui"
import { useAuth } from "@/hooks/use-auth"

export function LoginPage() {
  const { login, status } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const [busy, setBusy] = React.useState(false)

  if (status === "setup") return <Navigate to="/register" replace />

  if (status === "authenticated") return <Navigate to="/books" replace />

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await login(email, password)
      navigate("/books", { replace: true })
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign in failed")
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout>
      <div className="mb-8 flex items-center gap-2 lg:hidden">
        <span className="flex size-8 items-center justify-center rounded-control bg-brand text-brand-ink">
          <PlantPot className="size-4" />
        </span>
        <span className="text-sm font-semibold">Shiori</span>
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-ink">Sign in</h2>
      <p className="mt-1 text-sm text-ink-muted">Use your library account to continue.</p>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-3">
        <Field label="Email" required>
          <Input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              return setEmail(event.target.value)
            }}
            required
          />
        </Field>
        <Field label="Password" required>
          <Input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              return setPassword(event.target.value)
            }}
            required
          />
        </Field>
        {error && <Alert tone="error">{error}</Alert>}
        <Button type="submit" isLoading={busy} loadingText="Signing in…" className="mt-1">
          {busy && <Loader className="size-4 animate-spin" />}
          Sign in
        </Button>
      </form>
    </AuthLayout>
  )
}
