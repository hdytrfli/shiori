import { PlantPot } from "lucide-react"
import * as React from "react"
import { Navigate, useNavigate } from "react-router-dom"

import { Button } from "@/components/controls/button"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { AuthLayout } from "@/features/auth/auth-layout"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"

export function LoginPage() {
  const { login, status } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [busy, setBusy] = React.useState(false)

  if (status === "setup") return <Navigate to="/register" replace />

  if (status === "authenticated") return <Navigate to="/books" replace />

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setBusy(true)
    try {
      await login(email, password)
      navigate("/books", { replace: true })
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Sign in failed"
      toast({ title: "Sign in failed", description: message, tone: "error" })
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout>
      <div className="mb-8 flex items-center gap-2 lg:hidden">
        <span className="flex size-8 items-center justify-center rounded-lg bg-ink text-canvas">
          <PlantPot />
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
        <Button type="submit" isLoading={busy} loadingText="Signing in…" className="mt-1">
          Sign in
        </Button>
      </form>
    </AuthLayout>
  )
}
