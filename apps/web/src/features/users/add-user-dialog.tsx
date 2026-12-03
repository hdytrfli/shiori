import type { CreateUserInput } from "@shiori/shared"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ArrowUpRight, Plus } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { OptionCard } from "@/components/forms/option-card"
import { Text } from "@/components/foundations/text"
import { FormGrid } from "@/components/layout/form-grid"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/overlays/dialog"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"

const emptyForm: CreateUserInput = {
  email: "",
  name: "",
  password: "",
  role: "member",
}

export function AddUserDialog() {
  const toast = useToast()
  const queryClient = useQueryClient()
  const [open, setOpen] = React.useState(false)
  const [form, setForm] = React.useState<CreateUserInput>(emptyForm)
  const [error, setError] = React.useState<string | null>(null)

  const create = useMutation({
    mutationFn: (input: CreateUserInput) => {
      return api.users.create(input)
    },
    onSuccess: () => {
      setOpen(false)
      setForm(emptyForm)
      setError(null)
      void queryClient.invalidateQueries({ queryKey: ["users"] })
      toast({
        title: "User created",
        description: "The account can sign in now.",
        tone: "success",
      })
    },
    onError: (caught: Error) => {
      setError(caught.message)
      toast({ title: "Could not create user", description: caught.message, tone: "error" })
    },
  })

  const update = <Key extends keyof CreateUserInput>(key: Key, value: CreateUserInput[Key]) => {
    setForm((current) => {
      return { ...current, [key]: value }
    })
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    create.mutate(form)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="-ml-1 shrink-0" aria-hidden="true" />
          Add user
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={submit}>
          <DialogHeader>
            <DialogTitle>Add user to this workspace</DialogTitle>
            <DialogDescription>
              Create a local account that can sign in immediately.
            </DialogDescription>
            <FormGrid columns={1} className="mt-4">
              <Field label="Name" required>
                <Input
                  value={form.name}
                  onChange={(event) => {
                    return update("name", event.target.value)
                  }}
                  placeholder="Name"
                  required
                />
              </Field>
              <Field label="Email" required>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(event) => {
                    return update("email", event.target.value)
                  }}
                  placeholder="name@example.com"
                  required
                />
              </Field>
              <Field label="Password" hint="At least 8 characters." required>
                <Input
                  type="password"
                  value={form.password}
                  onChange={(event) => {
                    return update("password", event.target.value)
                  }}
                  required
                />
              </Field>
              <OptionCard
                control="switch"
                checked={form.role === "admin"}
                onChange={(checked) => {
                  return update("role", checked ? "admin" : "member")
                }}
                title="Administrator"
                description="Can manage members, settings, and access."
              />
            </FormGrid>
            {error && (
              <Text as="p" size="xs" tone="danger" className="mt-3">
                {error}
              </Text>
            )}
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Go back
              </Button>
            </DialogClose>
            <Button type="submit" isLoading={create.isPending} loadingText="Adding…">
              <ArrowUpRight />
              Add user
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
