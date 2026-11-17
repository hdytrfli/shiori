import type { Role, UpdateUserInput, User } from "@shiori/shared"
import { ArrowUpRight, MoreHorizontal, Trash2 } from "lucide-react"
import * as React from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/dropdown"
import { ConfirmDialog } from "@/components/feedback/confirm-dialog"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/tremor/drawer"
import { Button, Field, Input, Switch } from "@/components/ui"

interface FormState {
  name: string
  email: string
  role: Role
  password: string
}

const emptyForm: FormState = {
  name: "",
  email: "",
  role: "member",
  password: "",
}

export function UserSheet({
  open,
  onOpenChange,
  user,
  pending,
  deleting = false,
  onDelete,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  user: User | null
  pending: boolean
  deleting?: boolean
  onDelete?: () => void
  onSubmit: (input: UpdateUserInput) => void
}) {
  const [form, setForm] = React.useState<FormState>(emptyForm)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = React.useState(false)

  React.useEffect(() => {
    if (!open || !user) return
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      password: "",
    })
  }, [open, user])

  const update = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((current) => {
      return { ...current, [key]: value }
    })
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      password: form.password === "" ? undefined : form.password,
    })
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="sm:max-w-xl">
        <DrawerHeader>
          <DrawerTitle>Account details</DrawerTitle>
        </DrawerHeader>
        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <DrawerBody className="-mx-6 space-y-4 overflow-y-auto border-t border-line px-6">
            <Field label="Name" required>
              <Input
                value={form.name}
                onChange={(event) => {
                  return update("name", event.target.value)
                }}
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
                required
              />
            </Field>
            <Field label="New password" hint="Leave blank to keep the current password.">
              <Input
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={(event) => {
                  return update("password", event.target.value)
                }}
              />
            </Field>
            <label className="flex items-center gap-2 text-sm text-ink">
              <Switch
                checked={form.role === "admin"}
                onChange={(checked) => {
                  return update("role", checked ? "admin" : "member")
                }}
              />
              Administrator
            </label>
          </DrawerBody>
          <DrawerFooter>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
              <DrawerClose asChild>
                <Button type="button" variant="secondary" disabled={pending || deleting}>
                  Cancel
                </Button>
              </DrawerClose>
              <Button type="submit" isLoading={pending} loadingText="Saving…">
                <ArrowUpRight className="size-4" />
                Save changes
              </Button>
              {onDelete && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="More user actions">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem
                      icon={<Trash2 className="size-4" />}
                      tone="danger"
                      disabled={deleting}
                      onSelect={() => {
                        return setConfirmDeleteOpen(true)
                      }}>
                      Delete user
                    </DropdownMenuItem>
                    <DropdownMenuFooter>
                      Removes the account and signs the user out.
                    </DropdownMenuFooter>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </DrawerFooter>
        </form>
        <ConfirmDialog
          open={confirmDeleteOpen}
          onOpenChange={setConfirmDeleteOpen}
          title="Delete user?"
          description={
            "This removes " +
            (user?.name ?? "this account") +
            " and signs them out. Their books stay in the catalog."
          }
          confirmLabel="Delete user"
          tone="danger"
          pending={deleting}
          onConfirm={() => {
            return onDelete?.()
          }}
        />
      </DrawerContent>
    </Drawer>
  )
}
