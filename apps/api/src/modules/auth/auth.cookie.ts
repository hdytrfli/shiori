import { API_PREFIX } from "@shiori/shared"
import type { Request, Response } from "express"

import { env } from "@/config/env"

export const REFRESH_COOKIE = "shiori_refresh"
export const REFRESH_COOKIE_PATH = API_PREFIX + "/auth"

function isSecureRequest(req: Request): boolean {
  const forwarded = req.get("x-forwarded-proto")
  if (forwarded) return forwarded.split(",")[0]?.trim() === "https"
  return req.secure
}

function readCookie(header: string | undefined, name: string): string | null {
  if (!header) return null

  for (const part of header.split(";")) {
    const separator = part.indexOf("=")
    if (separator === -1) continue
    if (part.slice(0, separator).trim() !== name) continue

    const value = part.slice(separator + 1).trim()
    try {
      return decodeURIComponent(value)
    } catch {
      return value
    }
  }

  return null
}

export function getRefreshCookie(req: Request): string | null {
  return readCookie(req.headers.cookie, REFRESH_COOKIE)
}

export function setRefreshCookie(req: Request, res: Response, token: string): void {
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: isSecureRequest(req),
    sameSite: "lax",
    path: REFRESH_COOKIE_PATH,
    maxAge: env.REFRESH_TOKEN_DAYS * 24 * 60 * 60 * 1000,
  })
}

export function clearRefreshCookie(req: Request, res: Response): void {
  res.clearCookie(REFRESH_COOKIE, {
    httpOnly: true,
    secure: isSecureRequest(req),
    sameSite: "lax",
    path: REFRESH_COOKIE_PATH,
  })
}
