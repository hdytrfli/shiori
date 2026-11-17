import { LOG_LEVELS } from "@shiori/shared"
import { z } from "zod"

export const LogQuerySchema = z.object({
  level: z.preprocess(
    (value) => {
      const text = typeof value === "string" ? value : "all"
      if (!text || text === "all") return []
      return text.split(",").filter((item) => {
        return (LOG_LEVELS as readonly string[]).includes(item)
      })
    },
    z.array(z.enum(LOG_LEVELS)),
  ),
  keyword: z.string().default(""),
  page: z.coerce.number().int().min(1).default(1),
  size: z.coerce.number().int().min(1).max(100).default(25),
})

export const LogDeleteSchema = z.object({
  ids: z.array(z.number().int().positive()).min(1),
})
