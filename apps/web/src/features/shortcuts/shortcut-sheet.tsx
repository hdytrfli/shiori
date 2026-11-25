import type { Shortcut } from "@shiori/shared"
import { ArrowUpRight } from "lucide-react"
import * as React from "react"

import { Button, Field, FormGrid, Input, OptionCard } from "@/components"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/overlays/drawer"

interface FormState {
  title: string
  url: string
  adminOnly: boolean
}

const emptyForm: FormState = {
  title: "",
  url: "",
  adminOnly: false,
}

export function ShortcutSheet({
  open,
  onOpenChange,
  shortcut,
  pending,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  shortcut: Shortcut | null
  pending: boolean
  onSubmit: (input: { title: string; url: string; adminOnly: boolean }) => void
}) {
  const [form, setForm] = React.useState<FormState>(emptyForm)

  React.useEffect(() => {
    if (!open || !shortcut) return
    setForm({ title: shortcut.title, url: shortcut.url, adminOnly: shortcut.adminOnly })
  }, [open, shortcut])

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    onSubmit({
      title: form.title.trim(),
      url: form.url.trim(),
      adminOnly: form.adminOnly,
    })
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="sm:max-w-xl">
        <DrawerHeader>
          <DrawerTitle>Edit shortcut</DrawerTitle>
        </DrawerHeader>
        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <DrawerBody className="-mx-6 overflow-y-auto border-t border-line px-6">
            <FormGrid columns={1}>
              <Field label="Title" required>
                <Input
                  value={form.title}
                  onChange={(event) => {
                    return setForm((current) => {
                      return { ...current, title: event.target.value }
                    })
                  }}
                  placeholder="Catalog"
                  required
                />
              </Field>
              <Field label="URL" hint="Use an https:// URL or an app-relative path." required>
                <Input
                  value={form.url}
                  onChange={(event) => {
                    return setForm((current) => {
                      return { ...current, url: event.target.value }
                    })
                  }}
                  placeholder="/books or https://example.com"
                  required
                />
              </Field>
              <OptionCard
                control="switch"
                checked={form.adminOnly}
                onChange={(checked) => {
                  return setForm((current) => {
                    return { ...current, adminOnly: checked }
                  })
                }}
                title="Administrators only"
                description="Only administrators can see this link in the sidebar."
              />
            </FormGrid>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button type="button" variant="secondary" disabled={pending}>
                Cancel
              </Button>
            </DrawerClose>
            <Button type="submit" isLoading={pending} loadingText="Saving…">
              <ArrowUpRight className="size-4" />
              Save changes
            </Button>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  )
}
