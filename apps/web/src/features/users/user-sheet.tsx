import type { Role, UpdateUserInput, User } from "@shiori/shared"
import { ArrowUpRight, MoreHorizontal, Trash2 } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { OptionCard } from "@/components/forms/option-card"
import { FormGrid } from "@/components/layout/form-grid"
import { ConfirmDialog } from "@/components/overlays/confirm-dialog"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerForm,
  DrawerHeader,
  DrawerTitle,
} from "@/components/overlays/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"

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
      <DrawerContent size="xl">
        <DrawerHeader>
          <DrawerTitle>Account details</DrawerTitle>
        </DrawerHeader>
        <DrawerForm onSubmit={submit}>
          <DrawerBody>
            <FormGrid>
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
              <Field
                label="New password"
                hint="Leave blank to keep the current password."
                span="full">
                <Input
                  type="password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(event) => {
                    return update("password", event.target.value)
                  }}
                />
              </Field>
              <OptionCard
                className="col-span-full"
                control="switch"
                checked={form.role === "admin"}
                onChange={(checked) => {
                  return update("role", checked ? "admin" : "member")
                }}
                title="Administrator"
                description="Can manage members, settings, and access."
              />
            </FormGrid>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button type="button" variant="secondary" disabled={pending || deleting}>
                Cancel
              </Button>
            </DrawerClose>
            <Button type="submit" isLoading={pending} loadingText="Saving…">
              <ArrowUpRight />
              Save changes
            </Button>
            {onDelete && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="ghost" shape="icon" tooltip="More user actions">
                    <MoreHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  footer={
                    <DropdownMenuFooter>
                      Removes the account and signs the user out.
                    </DropdownMenuFooter>
                  }>
                  <DropdownMenuItem
                    icon={<Trash2 />}
                    tone="danger"
                    disabled={deleting}
                    onSelect={() => {
                      return setConfirmDeleteOpen(true)
                    }}>
                    Delete user
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </DrawerFooter>
        </DrawerForm>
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
