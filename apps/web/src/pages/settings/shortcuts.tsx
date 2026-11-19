import type { Shortcut } from "@shiori/shared"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ArrowUpRight, Link2, MoreHorizontal, Trash2 } from "lucide-react"
import * as React from "react"

import { Badge, Button, Field, IconTile, Input, Skeleton, Switch } from "@/components"
import { ContentLayout } from "@/components/layout/content-layout"
import { ConfirmDialog } from "@/components/overlays/confirm-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { Section } from "@/components/surfaces/section"
import { ShortcutSheet } from "@/features/shortcuts/shortcut-sheet"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"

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

function isExternal(url: string): boolean {
  return url.startsWith("http://") || url.startsWith("https://")
}

export function ShortcutsPage() {
  const toast = useToast()
  const queryClient = useQueryClient()
  const shortcutsQuery = useQuery({ queryKey: ["shortcuts"], queryFn: api.shortcuts.list })
  const [form, setForm] = React.useState<FormState>(emptyForm)
  const [selected, setSelected] = React.useState<Shortcut | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<Shortcut | null>(null)

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: ["shortcuts"] })
  }

  const create = useMutation({
    mutationFn: () => {
      return api.shortcuts.create({
        title: form.title.trim(),
        url: form.url.trim(),
        adminOnly: form.adminOnly,
      })
    },
    onSuccess: () => {
      invalidate()
      setForm(emptyForm)
      toast({
        title: "Shortcut created",
        description: "It now appears in the sidebar.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({
        title: "Could not create shortcut",
        description: error.message,
        tone: "error",
      })
    },
  })

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: FormState }) => {
      return api.shortcuts.update(id, input)
    },
    onSuccess: () => {
      setSelected(null)
      invalidate()
      toast({
        title: "Shortcut updated",
        description: "The sidebar link was updated.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({
        title: "Could not update shortcut",
        description: error.message,
        tone: "error",
      })
    },
  })

  const remove = useMutation({
    mutationFn: (id: string) => {
      return api.shortcuts.delete(id)
    },
    onSuccess: () => {
      invalidate()
      toast({
        title: "Shortcut deleted",
        description: "The link was removed from the sidebar.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({
        title: "Could not delete shortcut",
        description: error.message,
        tone: "error",
      })
    },
  })

  const shortcuts = shortcutsQuery.data ?? []

  return (
    <React.Fragment>
      <ContentLayout>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            create.mutate()
          }}>
          <Section
            title="Add a shortcut"
            description="Links shown in the sidebar for quick access. Use an https:// URL or an app-relative path.">
            <div className="space-y-4">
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
              <label className="flex items-center gap-2 text-sm text-ink">
                <Switch
                  checked={form.adminOnly}
                  onChange={(checked) => {
                    return setForm((current) => {
                      return { ...current, adminOnly: checked }
                    })
                  }}
                />
                Administrators only
              </label>
              <div className="flex items-center justify-end pt-1">
                <Button type="submit" isLoading={create.isPending} loadingText="Creating…">
                  <ArrowUpRight className="size-4" />
                  Create shortcut
                </Button>
              </div>
            </div>
          </Section>
        </form>

        <Section
          title="Sidebar links"
          description="These shortcuts appear in the sidebar for everyone allowed to see them. Select one to edit it in the sheet.">
          {shortcutsQuery.isLoading && <Skeleton className="h-40" />}
          {!shortcutsQuery.isLoading && (
            <ul role="list">
              {shortcuts.map((shortcut) => {
                const external = isExternal(shortcut.url)
                return (
                  <li
                    key={shortcut.id}
                    className="flex items-center justify-between gap-x-6 py-2.5">
                    <div className="flex min-w-0 items-center gap-x-4">
                      <a
                        href={shortcut.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                        className="shrink-0"
                        aria-label={"Open " + shortcut.title}>
                        <IconTile icon={Link2} />
                      </a>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">{shortcut.title}</p>
                        <p className="truncate text-xs text-ink-muted">{shortcut.url}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {shortcut.adminOnly ? <Badge variant="default">Admin</Badge> : null}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" shape="icon" tooltip="More shortcut actions">
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                          <DropdownMenuItem
                            onSelect={() => {
                              return setSelected(shortcut)
                            }}>
                            Edit shortcut
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            icon={<Trash2 className="size-4" />}
                            tone="danger"
                            onSelect={() => {
                              return setDeleteTarget(shortcut)
                            }}>
                            Delete shortcut
                          </DropdownMenuItem>
                          <DropdownMenuFooter className="max-w-56 truncate">
                            {shortcut.url}
                          </DropdownMenuFooter>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Section>
      </ContentLayout>

      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title="Delete shortcut?"
        description={
          "This removes “" + (deleteTarget?.title ?? "this shortcut") + "” from the sidebar."
        }
        confirmLabel="Delete shortcut"
        tone="danger"
        onConfirm={() => {
          if (deleteTarget) remove.mutate(deleteTarget.id)
        }}
      />

      <ShortcutSheet
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
        shortcut={selected}
        pending={update.isPending}
        onSubmit={(input) => {
          if (!selected) return
          update.mutate({ id: selected.id, input })
        }}
      />
    </React.Fragment>
  )
}
