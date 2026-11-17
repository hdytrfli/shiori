import type { AuthUser } from "@shiori/shared"
import type { NextFunction, Request, RequestHandler, Response } from "express"

import { ForbiddenError, UnauthorizedError } from "@/errors/app-error"
import { verifyAccessToken } from "@/lib/tokens"

declare global {
  namespace Express {
    interface Locals {
      user?: AuthUser
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization
  if (!header?.startsWith("Bearer ")) {
    next(new UnauthorizedError("Missing bearer token"))
    return
  }

  try {
    const accessToken = header.slice(7)
    const payload = verifyAccessToken(accessToken)
    res.locals.user = {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    }
    next()
  } catch (error) {
    next(error)
  }
}

export function getAuthUser(res: Response): AuthUser {
  const user = res.locals.user
  if (!user) throw new UnauthorizedError("Authentication is required")
  return user
}

export const requireAdmin: RequestHandler = (_req, res, next) => {
  const user = getAuthUser(res)
  if (user.role !== "admin") {
    next(new ForbiddenError("Administrator access required"))
    return
  }
  next()
}
