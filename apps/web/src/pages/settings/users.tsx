import type { UpdateUserInput, User } from "@shiori/shared"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { ChevronRight } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Badge } from "@/components/display/badge"
import { Skeleton } from "@/components/display/skeleton"
import { Avatar, AvatarBadge } from "@/components/foundations/avatar"
import { List, ListItem } from "@/components/layout/list"
import { ErrorState } from "@/components/surfaces/error-state"
import { Section } from "@/components/surfaces/section"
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
    <Section
      title="Team members"
      description="Administrators can add and review local accounts. Passwords are hashed with bcrypt."
      actions={<AddUserDialog />}>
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
        <List className="space-y-1">
          {(usersQuery.data ?? []).map((account) => {
            const leading =
              account.id === currentUser?.id ? (
                <AvatarBadge status="online">
                  <Avatar name={account.name} />
                </AvatarBadge>
              ) : (
                <Avatar name={account.name} />
              )

            return (
              <ListItem
                key={account.id}
                leading={leading}
                title={account.name}
                description={account.email}
                trailing={
                  <React.Fragment>
                    <Badge variant={account.role === "admin" ? "primary" : "neutral"}>
                      {account.role === "admin" ? "Admin" : "Reviewer"}
                    </Badge>
                    <ChevronRight className="text-ink-muted" aria-hidden="true" />
                  </React.Fragment>
                }
                onClick={() => {
                  return setSelected(account)
                }}
              />
            )
          })}
        </List>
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
    </Section>
  )
}
