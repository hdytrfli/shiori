import pino, { type LoggerOptions } from "pino"

import { env } from "@/config/env"

const options: LoggerOptions = { level: env.LOG_LEVEL }

if (env.NODE_ENV !== "production") {
  options.transport = {
    target: "pino-pretty",
    options: { colorize: true, translateTime: "SYS:standard" },
  }
}

export const logger = pino(options)
