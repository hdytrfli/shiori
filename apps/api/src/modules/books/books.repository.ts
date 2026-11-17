import { randomUUID } from "node:crypto"

import type {
  Book,
  BookListQuery,
  BookSort,
  BookStats,
  BookTrendPoint,
  CreateBookInput,
  Paginated,
  UpdateBookInput,
} from "@shiori/shared"
import { and, asc, desc, eq, inArray, like, or, sql, type SQL } from "drizzle-orm"
import type { SQLiteColumn } from "drizzle-orm/sqlite-core"

import type { Database } from "@/db/client"
import { books, type BookRow } from "@/db/schema"
import { fmt, nowIso } from "@/lib/utils"

function toBook(row: BookRow): Book {
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    isbn: row.isbn,
    status: row.status,
    publishedYear: row.publishedYear,
    rating: row.rating,
    createdBy: row.createdBy,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

const sortColumns: Record<BookSort, SQLiteColumn> = {
  title: books.title,
  author: books.author,
  status: books.status,
  publishedYear: books.publishedYear,
  rating: books.rating,
  createdAt: books.createdAt,
  updatedAt: books.updatedAt,
}

export class BooksRepository {
  constructor(private readonly db: Database) {}

  async page(query: BookListQuery): Promise<Paginated<Book>> {
    const clauses: SQL[] = []
    if (query.keyword) {
      const term = query.keyword.trim().toLowerCase()
      const pattern = fmt("%%%s%%", term)
      const search = or(
        like(sql`lower(${books.title})`, pattern),
        like(sql`lower(${books.author})`, pattern),
        like(sql`lower(coalesce(${books.isbn}, ''))`, pattern),
      )
      if (search) clauses.push(search)
    }
    if (query.status.length > 0) clauses.push(inArray(books.status, query.status))

    const where = clauses.length > 0 ? and(...clauses) : undefined
    const total = await this.db.$count(books, where)
    const order =
      query.sort === "none"
        ? desc(books.id)
        : query.direction === "asc"
          ? asc(sortColumns[query.sort])
          : desc(sortColumns[query.sort])
    const offset = Math.max(0, (query.page - 1) * query.size)

    const rows = await this.db.query.books.findMany({
      where,
      orderBy: [order, desc(books.id)],
      limit: query.size,
      offset,
    })

    return {
      items: rows.map(toBook),
      total,
      page: query.page,
      pageSize: query.size,
      pages: Math.max(1, Math.ceil(total / query.size)),
    }
  }

  async stats(): Promise<BookStats> {
    const rows = await this.db
      .select({ status: books.status, total: sql<number>`count(*)` })
      .from(books)
      .groupBy(books.status)
    const stats: BookStats = {
      total: 0,
      available: 0,
      borrowed: 0,
      lost: 0,
      archived: 0,
      overdue: 0,
    }
    for (const row of rows) {
      const count = Number(row.total)
      stats.total += count
      stats[row.status] = count
    }
    return stats
  }

  async trend(days: number): Promise<BookTrendPoint[]> {
    const rows = await this.db
      .select({ createdAt: books.createdAt, updatedAt: books.updatedAt })
      .from(books)
    const dates: string[] = []
    for (let index = days - 1; index >= 0; index -= 1) {
      const date = new Date()
      date.setDate(date.getDate() - index)
      const day = date.toISOString().slice(0, 10)
      dates.push(day)
    }
    return dates.map((date) => {
      let created = 0
      let updated = 0
      for (const row of rows) {
        if (row.createdAt.startsWith(date)) created += 1
        if (row.updatedAt.startsWith(date)) updated += 1
      }
      return { date: date.slice(5), created, updated }
    })
  }

  async findById(id: string): Promise<Book | null> {
    const row = await this.db.query.books.findFirst({ where: eq(books.id, id) })
    return row ? toBook(row) : null
  }

  async create(input: CreateBookInput, createdBy: string): Promise<Book> {
    const timestamp = nowIso()
    const row: BookRow = {
      id: randomUUID(),
      title: input.title,
      author: input.author,
      isbn: input.isbn,
      status: input.status,
      publishedYear: input.publishedYear,
      rating: input.rating,
      createdBy,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    await this.db.insert(books).values(row)
    return toBook(row)
  }

  async update(id: string, input: UpdateBookInput): Promise<Book | null> {
    const existing = await this.findById(id)
    if (!existing) return null
    const updated: Book = {
      ...existing,
      ...input,
      updatedAt: nowIso(),
    }
    await this.db
      .update(books)
      .set({
        title: updated.title,
        author: updated.author,
        isbn: updated.isbn,
        status: updated.status,
        publishedYear: updated.publishedYear,
        rating: updated.rating,
        updatedAt: updated.updatedAt,
      })
      .where(eq(books.id, id))
    return updated
  }

  async delete(id: string): Promise<boolean> {
    const existing = await this.findById(id)
    if (!existing) return false
    await this.db.delete(books).where(eq(books.id, id))
    return true
  }
}
