import { randomUUID } from "node:crypto"

import type { CreateUserInput, UpdateUserInput, User } from "@shiori/shared"
import { eq } from "drizzle-orm"

import type { Database } from "@/db/client"
import { toUser } from "@/db/mappers"
import { users, type UserRow } from "@/db/schema"
import { nowIso } from "@/lib/utils"

export class UsersRepository {
  constructor(private readonly db: Database) {}

  async list(): Promise<User[]> {
    const rows = await this.db.query.users.findMany({ orderBy: users.name })
    return rows.map(toUser)
  }

  async findById(id: string): Promise<UserRow | null> {
    const row = await this.db.query.users.findFirst({ where: eq(users.id, id) })
    return row ?? null
  }

  async findByEmail(email: string): Promise<UserRow | null> {
    const row = await this.db.query.users.findFirst({ where: eq(users.email, email) })
    return row ?? null
  }

  async create(input: CreateUserInput, passwordHash: string): Promise<User> {
    const timestamp = nowIso()
    const row: UserRow = {
      id: randomUUID(),
      email: input.email.trim().toLowerCase(),
      name: input.name.trim(),
      passwordHash,
      role: input.role,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    await this.db.insert(users).values(row)
    return toUser(row)
  }

  async countAdmins(): Promise<number> {
    return this.db.$count(users, eq(users.role, "admin"))
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.db.delete(users).where(eq(users.id, id))
    return result.rowsAffected > 0
  }

  async update(id: string, input: UpdateUserInput, passwordHash?: string): Promise<User | null> {
    const [row] = await this.db
      .update(users)
      .set({
        email: input.email?.trim().toLowerCase(),
        name: input.name?.trim(),
        role: input.role,
        passwordHash,
        updatedAt: nowIso(),
      })
      .where(eq(users.id, id))
      .returning()
    if (!row) return null
    return toUser(row)
  }
}
