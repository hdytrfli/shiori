import { z } from "zod"

export const SetupSchema = z.object({
  name: z.string().min(1).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(128),
})

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
})

export const RefreshSchema = z.object({
  refreshToken: z.string().min(1),
})

export type SetupBody = z.infer<typeof SetupSchema>
export type LoginBody = z.infer<typeof LoginSchema>
export type RefreshBody = z.infer<typeof RefreshSchema>
