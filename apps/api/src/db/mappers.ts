import type { User } from "@shiori/shared"

import type { UserRow } from "@/db/schema"

export function toUser(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: row.role,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}
