import { BOOK_SORTS, BOOK_STATUSES, DEFAULT_PAGE_SIZE, SORT_DIRECTIONS } from "@shiori/shared"
import { z } from "zod"

const BookFields = {
  title: z.string().min(1).max(200),
  author: z.string().min(1).max(160),
  isbn: z.string().max(32).nullable().default(null),
  status: z.enum(BOOK_STATUSES),
  publishedYear: z.number().int().min(0).max(3000).nullable().default(null),
  rating: z.number().int().min(0).max(5).default(0),
}

export const CreateBookSchema = z.object(BookFields)

export const UpdateBookSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  author: z.string().min(1).max(160).optional(),
  isbn: z.string().max(32).nullable().optional(),
  status: z.enum(BOOK_STATUSES).optional(),
  publishedYear: z.number().int().min(0).max(3000).nullable().optional(),
  rating: z.number().int().min(0).max(5).optional(),
})

export const BookPageQuerySchema = z.object({
  keyword: z.string().default(""),
  status: z.preprocess(
    (value) => {
      const text = typeof value === "string" ? value : "all"
      if (!text || text === "all") return []
      return text.split(",").filter((item) => {
        return (BOOK_STATUSES as readonly string[]).includes(item)
      })
    },
    z.array(z.enum(BOOK_STATUSES)),
  ),
  sort: z.union([z.enum(BOOK_SORTS), z.literal("none")]).default("updatedAt"),
  direction: z.enum(SORT_DIRECTIONS).default("desc"),
  page: z.coerce.number().int().min(1).default(1),
  size: z.coerce.number().int().min(1).max(100).default(DEFAULT_PAGE_SIZE),
})

export const BookTrendQuerySchema = z.object({
  days: z.coerce.number().int().min(1).max(90).default(14),
})

export type CreateBookBody = z.infer<typeof CreateBookSchema>
export type UpdateBookBody = z.infer<typeof UpdateBookSchema>
export type BookPageQuery = z.infer<typeof BookPageQuerySchema>
