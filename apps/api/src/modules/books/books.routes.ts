import { Router } from "express"

import { BadRequestError } from "@/errors/app-error"
import { getAuthUser, requireAuth } from "@/middleware/auth"
import {
  BookPageQuerySchema,
  BookTrendQuerySchema,
  CreateBookSchema,
  UpdateBookSchema,
} from "@/modules/books/books.schema"
import type { BooksService } from "@/modules/books/books.service"

export function createBooksRouter(service: BooksService): Router {
  const router = Router()

  router.get("/page", requireAuth, async (req, res) => {
    const query = BookPageQuerySchema.parse(req.query)
    const page = await service.page(query)
    res.json(page)
  })

  router.get("/stats", requireAuth, async (_req, res) => {
    const stats = await service.stats()
    res.json(stats)
  })

  router.get("/trend", requireAuth, async (req, res) => {
    const query = BookTrendQuerySchema.parse(req.query)
    const trend = await service.trend(query.days)
    res.json(trend)
  })

  router.post("/", requireAuth, async (req, res) => {
    const input = CreateBookSchema.parse(req.body)
    const user = getAuthUser(res)
    const book = await service.create(input, user.id)
    res.status(201).json(book)
  })

  router.patch("/:id", requireAuth, async (req, res) => {
    const id = req.params.id
    if (typeof id !== "string" || id.length === 0) {
      throw new BadRequestError("Book id is required")
    }
    const input = UpdateBookSchema.parse(req.body)
    const book = await service.update(id, input)
    res.json(book)
  })

  router.delete("/:id", requireAuth, async (req, res) => {
    const id = req.params.id
    if (typeof id !== "string" || id.length === 0) {
      throw new BadRequestError("Book id is required")
    }
    await service.delete(id)
    res.status(204).send()
  })

  return router
}
