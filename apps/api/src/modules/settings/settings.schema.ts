import { DATE_FORMATS } from "@shiori/shared"
import { z } from "zod"

export const SettingsSchema = z.object({
  libraryName: z.string().min(1).max(80),
  defaultPageSize: z.number().int().min(1).max(100),
  borrowLimit: z.number().int().min(0).max(50),
  dateFormat: z.enum(DATE_FORMATS),
})

export type SettingsBody = z.infer<typeof SettingsSchema>
