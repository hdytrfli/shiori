import { randomUUID } from "node:crypto"

import type { SetupInput } from "@shiori/shared"
import { and, eq, gt, isNull } from "drizzle-orm"

import type { Database } from "@/db/client"
import { refreshTokens, users, type UserRow } from "@/db/schema"
import { nowIso } from "@/lib/utils"

export interface StoredRefreshToken {
  id: string
  userId: string
  revokedAt: string | null
  expiresAt: string
}

export class AuthRepository {
  constructor(private readonly db: Database) {}

  async requiresSetup(): Promise<boolean> {
    const total = await this.db.$count(users)
    return total === 0
  }

  async createFirstAdmin(input: SetupInput, passwordHash: string): Promise<UserRow | null> {
    const timestamp = nowIso()
    return this.db.transaction(async (tx) => {
      const total = await tx.$count(users)
      if (total > 0) return null
      const row: UserRow = {
        id: randomUUID(),
        email: input.email.trim().toLowerCase(),
        name: input.name.trim(),
        passwordHash,
        role: "admin",
        createdAt: timestamp,
        updatedAt: timestamp,
      }
      await tx.insert(users).values(row)
      return row
    })
  }

  async findUserByEmail(email: string): Promise<UserRow | null> {
    const row = await this.db.query.users.findFirst({ where: eq(users.email, email) })
    return row ?? null
  }

  async findUserById(id: string): Promise<UserRow | null> {
    const row = await this.db.query.users.findFirst({ where: eq(users.id, id) })
    return row ?? null
  }

  async createRefreshToken(userId: string, tokenHash: string, expiresAt: string): Promise<void> {
    await this.db.insert(refreshTokens).values({
      id: randomUUID(),
      userId,
      tokenHash,
      expiresAt,
      createdAt: nowIso(),
    })
  }

  async findRefreshToken(tokenHash: string): Promise<StoredRefreshToken | null> {
    const row = await this.db.query.refreshTokens.findFirst({
      columns: { id: true, userId: true, revokedAt: true, expiresAt: true },
      where: eq(refreshTokens.tokenHash, tokenHash),
    })
    return row ?? null
  }

  async rotateRefreshToken(input: {
    currentId: string
    userId: string
    tokenHash: string
    expiresAt: string
  }): Promise<boolean> {
    const timestamp = nowIso()
    return this.db.transaction(async (tx) => {
      const result = await tx
        .update(refreshTokens)
        .set({ revokedAt: timestamp })
        .where(
          and(
            eq(refreshTokens.id, input.currentId),
            isNull(refreshTokens.revokedAt),
            gt(refreshTokens.expiresAt, timestamp),
          ),
        )
      if (result.rowsAffected === 0) return false
      await tx.insert(refreshTokens).values({
        id: randomUUID(),
        userId: input.userId,
        tokenHash: input.tokenHash,
        expiresAt: input.expiresAt,
        createdAt: timestamp,
      })
      return true
    })
  }

  async revokeRefreshToken(id: string): Promise<void> {
    await this.db
      .update(refreshTokens)
      .set({ revokedAt: nowIso() })
      .where(and(eq(refreshTokens.id, id), isNull(refreshTokens.revokedAt)))
  }

  async revokeAllForUser(userId: string): Promise<void> {
    await this.db
      .update(refreshTokens)
      .set({ revokedAt: nowIso() })
      .where(and(eq(refreshTokens.userId, userId), isNull(refreshTokens.revokedAt)))
  }
}
