import { ROLES } from "@shiori/shared"
import { z } from "zod"

export const CreateUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(80),
  password: z.string().min(8).max(128),
  role: z.enum(ROLES),
})

export const UpdateUserSchema = z
  .object({
    email: z.string().email().optional(),
    name: z.string().min(1).max(80).optional(),
    password: z.string().min(8).max(128).optional(),
    role: z.enum(ROLES).optional(),
  })
  .refine(
    (value) => {
      return Object.keys(value).length > 0
    },
    {
      message: "At least one field is required",
    },
  )

export type CreateUserBody = z.infer<typeof CreateUserSchema>
export type UpdateUserBody = z.infer<typeof UpdateUserSchema>
