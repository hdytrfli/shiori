import type { ErrorRequestHandler, RequestHandler } from "express"
import { ZodError } from "zod"

import { env } from "@/config/env"
import { logger } from "@/config/logger"
import { AppError } from "@/errors/app-error"
import { fmt } from "@/lib/utils"

export const notFoundHandler: RequestHandler = (req, res) => {
  const message = fmt("No route for %s %s", req.method, req.originalUrl)
  res.status(404).json({
    error: {
      code: "NOT_FOUND",
      message,
    },
  })
}

export const errorHandler: ErrorRequestHandler = (error: unknown, req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(422).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Validation failed",
        details: error.issues,
      },
    })
    return
  }

  if (error instanceof AppError) {
    if (error.status >= 500) logger.error({ error, path: req.path }, error.message)
    res.status(error.status).json({
      error: {
        code: error.code,
        message: error.message,
        details: error.details,
      },
    })
    return
  }

  logger.error({ error, path: req.path }, "Unhandled request error")
  res.status(500).json({
    error: {
      code: "INTERNAL_ERROR",
      message: env.NODE_ENV === "production" ? "Internal server error" : String(error),
    },
  })
}
