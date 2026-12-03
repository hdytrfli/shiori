import { PlantPot } from "lucide-react"
import * as React from "react"
import { Navigate, useNavigate } from "react-router-dom"

import { Button } from "@/components/controls/button"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { AuthLayout } from "@/features/auth/auth-layout"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"

export function RegisterPage() {
  const { setup, status } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [confirm, setConfirm] = React.useState("")
  const [busy, setBusy] = React.useState(false)

  if (status === "authenticated") return <Navigate to="/books" replace />
  if (status === "anonymous") return <Navigate to="/login" replace />

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (password !== confirm) {
      toast({
        title: "Passwords do not match",
        description: "The confirmation must match the password.",
        tone: "error",
      })
      return
    }
    setBusy(true)
    try {
      await setup({ name: name.trim(), email: email.trim(), password })
      navigate("/books", { replace: true })
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Setup failed"
      toast({ title: "Setup failed", description: message, tone: "error" })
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
      <h2 className="text-2xl font-semibold tracking-tight text-ink">
        Create the first administrator
      </h2>
      <p className="mt-1 text-sm text-ink-muted">
        No accounts exist yet. Set up the account that will manage this library.
      </p>
      <form onSubmit={submit} className="mt-6 flex flex-col gap-3">
        <Field label="Name" required>
          <Input
            autoComplete="name"
            value={name}
            onChange={(event) => {
              return setName(event.target.value)
            }}
            required
          />
        </Field>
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
        <Field label="Password" hint="At least 8 characters." required>
          <Input
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => {
              return setPassword(event.target.value)
            }}
            minLength={8}
            required
          />
        </Field>
        <Field label="Confirm password" required>
          <Input
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(event) => {
              return setConfirm(event.target.value)
            }}
            minLength={8}
            required
          />
        </Field>
        <Button type="submit" isLoading={busy} loadingText="Creating account…" className="mt-1">
          Create administrator
        </Button>
      </form>
    </AuthLayout>
  )
}
