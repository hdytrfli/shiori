import { z } from "zod"

export const ShortcutSchema = z.object({
  title: z.string().min(1).max(80),
  url: z.string().min(1).max(2000),
  adminOnly: z.boolean(),
})

export type ShortcutBody = z.infer<typeof ShortcutSchema>
