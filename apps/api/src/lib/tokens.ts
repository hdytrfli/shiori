import { createHash, randomBytes } from "node:crypto"

import type { User } from "@shiori/shared"
import jwt from "jsonwebtoken"
import { z } from "zod"

import { env } from "@/config/env"
import { UnauthorizedError } from "@/errors/app-error"

const ISSUER = "shiori"
const ACCESS_TYPE = "access"

const AccessPayloadSchema = z.object({
  sub: z.string(),
  email: z.string(),
  name: z.string(),
  role: z.enum(["admin", "member"]),
  type: z.literal(ACCESS_TYPE),
})

type AccessPayload = z.infer<typeof AccessPayloadSchema>

export function createAccessToken(user: User): string {
  const payload: AccessPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    type: ACCESS_TYPE,
  }

  return jwt.sign(payload, env.ACCESS_TOKEN_SECRET, {
    expiresIn: env.ACCESS_TOKEN_TTL_MINUTES * 60,
    issuer: ISSUER,
  })
}

export function verifyAccessToken(token: string): AccessPayload {
  try {
    const decoded = jwt.verify(token, env.ACCESS_TOKEN_SECRET, {
      issuer: ISSUER,
    })

    const parsed = AccessPayloadSchema.safeParse(decoded)
    if (!parsed.success) throw new UnauthorizedError("Invalid access token")

    return parsed.data
  } catch (error) {
    if (error instanceof UnauthorizedError) throw error
    throw new UnauthorizedError("Invalid or expired access token")
  }
}

export function createRefreshToken(): string {
  return randomBytes(48).toString("base64url")
}

export function hashRefreshToken(token: string): string {
  return createHash("sha256")
    .update(token + env.REFRESH_TOKEN_PEPPER)
    .digest("hex")
}

export function refreshTokenExpiry(): string {
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + env.REFRESH_TOKEN_DAYS)
  return expiresAt.toISOString()
}
