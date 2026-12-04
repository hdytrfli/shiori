import type { AuthSession, SetupInput, User } from "@shiori/shared"
import { compare, hash } from "bcryptjs"

import { toUser } from "@/db/mappers"
import { ConflictError, UnauthorizedError } from "@/errors/app-error"
import {
  createAccessToken,
  createRefreshToken,
  hashRefreshToken,
  refreshTokenExpiry,
} from "@/lib/tokens"
import { AuthRepository } from "@/modules/auth/auth.repository"

export interface IssuedSession extends AuthSession {
  refreshToken: string
}

export class AuthService {
  constructor(private readonly repository: AuthRepository) {}

  setupRequired(): Promise<boolean> {
    return this.repository.requiresSetup()
  }

  async setup(input: SetupInput): Promise<IssuedSession> {
    const passwordHash = await hash(input.password, 12)
    const row = await this.repository.createFirstAdmin(input, passwordHash)
    if (!row) throw new ConflictError("Setup has already been completed")
    const user = toUser(row)
    return this.issueSession(user)
  }

  async login(email: string, password: string): Promise<IssuedSession> {
    const normalizedEmail = email.trim().toLowerCase()
    const row = await this.repository.findUserByEmail(normalizedEmail)
    if (!row) throw new UnauthorizedError("Invalid email or password")
    const valid = await compare(password, row.passwordHash)
    if (!valid) throw new UnauthorizedError("Invalid email or password")
    const user = toUser(row)
    return this.issueSession(user)
  }

  async refresh(rawRefreshToken: string): Promise<IssuedSession> {
    const tokenHash = hashRefreshToken(rawRefreshToken)
    const stored = await this.repository.findRefreshToken(tokenHash)
    if (!stored) throw new UnauthorizedError("Invalid refresh token")
    if (stored.revokedAt) {
      await this.repository.revokeAllForUser(stored.userId)
      throw new UnauthorizedError("Refresh token has already been used")
    }
    const expiresAt = new Date(stored.expiresAt).getTime()
    const now = Date.now()
    if (expiresAt <= now) {
      throw new UnauthorizedError("Refresh token has expired")
    }
    const row = await this.repository.findUserById(stored.userId)
    if (!row) throw new UnauthorizedError("User no longer exists")
    const user = toUser(row)
    const refreshToken = createRefreshToken()
    const nextTokenHash = hashRefreshToken(refreshToken)
    const nextExpiry = refreshTokenExpiry()
    const rotated = await this.repository.rotateRefreshToken({
      currentId: stored.id,
      userId: user.id,
      tokenHash: nextTokenHash,
      expiresAt: nextExpiry,
    })
    if (!rotated) {
      await this.repository.revokeAllForUser(stored.userId)
      throw new UnauthorizedError("Refresh token has already been used")
    }
    return {
      accessToken: createAccessToken(user),
      refreshToken,
      user,
    }
  }

  async logout(rawRefreshToken: string): Promise<void> {
    const tokenHash = hashRefreshToken(rawRefreshToken)
    const stored = await this.repository.findRefreshToken(tokenHash)
    if (stored && !stored.revokedAt) await this.repository.revokeRefreshToken(stored.id)
  }

  async me(userId: string): Promise<User> {
    const row = await this.repository.findUserById(userId)
    if (!row) throw new UnauthorizedError("User no longer exists")
    return toUser(row)
  }

  private async issueSession(user: User): Promise<IssuedSession> {
    const refreshToken = createRefreshToken()
    const tokenHash = hashRefreshToken(refreshToken)
    const expiresAt = refreshTokenExpiry()
    await this.repository.createRefreshToken(user.id, tokenHash, expiresAt)
    return {
      accessToken: createAccessToken(user),
      refreshToken,
      user,
    }
  }
}
