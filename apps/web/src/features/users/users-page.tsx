import type { UpdateUserInput, User } from "@shiori/shared"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ChevronRight } from "lucide-react"
import * as React from "react"

import { SectionLayout } from "@/components/layout/section-layout"
import { Avatar, AvatarBadge, Badge, Button, ErrorState, Skeleton } from "@/components/ui"
import { AddUserDialog } from "@/features/users/add-user-dialog"
import { UserSheet } from "@/features/users/user-sheet"
import { useAuth } from "@/hooks/use-auth"
import { useToast } from "@/hooks/use-toast"
import { api } from "@/lib/api"

export function UsersPage() {
  const toast = useToast()
  const { user: currentUser } = useAuth()
  const queryClient = useQueryClient()
  const usersQuery = useQuery({ queryKey: ["users"], queryFn: api.users.list })
  const [selected, setSelected] = React.useState<User | null>(null)

  const remove = useMutation({
    mutationFn: (id: string) => {
      return api.users.delete(id)
    },
    onSuccess: () => {
      setSelected(null)
      void queryClient.invalidateQueries({ queryKey: ["users"] })
      toast({
        title: "User deleted",
        description: "The account was removed from the workspace.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({ title: "Could not delete user", description: error.message, tone: "error" })
    },
  })

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateUserInput }) => {
      return api.users.update(id, input)
    },
    onSuccess: () => {
      setSelected(null)
      void queryClient.invalidateQueries({ queryKey: ["users"] })
      toast({
        title: "User updated",
        description: "The account details were saved.",
        tone: "success",
      })
    },
    onError: (error: Error) => {
      return toast({ title: "Could not update user", description: error.message, tone: "error" })
    },
  })

  return (
    <SectionLayout
      title="Team members"
      description="Administrators can add and review local accounts. Passwords are hashed with bcrypt."
      actions={<AddUserDialog />}
      divider={false}>
      {usersQuery.isError ? (
        <ErrorState
          description={usersQuery.error.message}
          action={
            <Button
              variant="secondary"
              onClick={() => {
                return void usersQuery.refetch()
              }}>
              Retry
            </Button>
          }
        />
      ) : usersQuery.isLoading ? (
        <Skeleton className="h-40" />
      ) : (
        <ul role="list" className="space-y-1">
          {(usersQuery.data ?? []).map((account) => (
            <li key={account.id}>
              <button
                type="button"
                onClick={() => {
                  return setSelected(account)
                }}
                className="flex w-full items-center justify-between gap-x-6 rounded-lg px-1 py-2.5 text-left transition hover:bg-surface-muted">
                <div className="flex min-w-0 items-center gap-x-4">
                  {account.id === currentUser?.id ? (
                    <AvatarBadge status="online">
                      <Avatar name={account.name} />
                    </AvatarBadge>
                  ) : (
                    <Avatar name={account.name} />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{account.name}</p>
                    <p className="truncate text-xs text-ink-muted">{account.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={account.role === "admin" ? "default" : "neutral"}>
                    {account.role === "admin" ? "Admin" : "Reviewer"}
                  </Badge>
                  <ChevronRight className="size-4 text-ink-muted" aria-hidden="true" />
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      <UserSheet
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
        user={selected}
        pending={update.isPending}
        deleting={remove.isPending}
        onDelete={
          selected && selected.id !== currentUser?.id
            ? () => {
                return remove.mutate(selected.id)
              }
            : undefined
        }
        onSubmit={(input) => {
          if (!selected) return
          update.mutate({ id: selected.id, input })
        }}
      />
    </SectionLayout>
  )
}
