import type { Shortcut } from "@shiori/shared"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ArrowUpRight, Link2, MoreHorizontal, Trash2 } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Badge } from "@/components/display/badge"
import { Skeleton } from "@/components/display/skeleton"
import { Field } from "@/components/forms/field"
import { Input } from "@/components/forms/input"
import { OptionCard } from "@/components/forms/option-card"
import { IconTile } from "@/components/foundations/icon-tile"
import { ContentLayout } from "@/components/layout/content-layout"
import { List, ListItem } from "@/components/layout/list"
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
              <div className="flex items-center justify-end pt-1">
                <Button type="submit" isLoading={create.isPending} loadingText="Creating…">
                  <ArrowUpRight />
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
            <List>
              {shortcuts.map((shortcut) => {
                const external = isExternal(shortcut.url)
                return (
                  <ListItem
                    key={shortcut.id}
                    leading={
                      <a
                        href={shortcut.url}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                        className="shrink-0"
                        aria-label={"Open " + shortcut.title}>
                        <IconTile icon={Link2} />
                      </a>
                    }
                    title={shortcut.title}
                    description={shortcut.url}
                    trailing={
                      <React.Fragment>
                        {shortcut.adminOnly ? <Badge variant="primary">Admin</Badge> : null}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" shape="icon" tooltip="More shortcut actions">
                              <MoreHorizontal />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            footer={
                              <DropdownMenuFooter className="max-w-56 truncate">
                                {shortcut.url}
                              </DropdownMenuFooter>
                            }>
                            <DropdownMenuItem
                              onSelect={() => {
                                return setSelected(shortcut)
                              }}>
                              Edit shortcut
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              icon={<Trash2 />}
                              tone="danger"
                              onSelect={() => {
                                return setDeleteTarget(shortcut)
                              }}>
                              Delete shortcut
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </React.Fragment>
                    }
                  />
                )
              })}
            </List>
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
