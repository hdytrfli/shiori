import type {
  Book,
  BookListQuery,
  BookStats,
  BookTrendPoint,
  CreateBookInput,
  Paginated,
  UpdateBookInput,
} from "@shiori/shared"

import { NotFoundError } from "@/errors/app-error"
import type { EventBus } from "@/events/event-bus"
import { BooksRepository } from "@/modules/books/books.repository"

export class BooksService {
  constructor(
    private readonly repository: BooksRepository,
    private readonly events: EventBus,
  ) {}

  page(query: BookListQuery): Promise<Paginated<Book>> {
    return this.repository.page(query)
  }

  stats(): Promise<BookStats> {
    return this.repository.stats()
  }

  trend(days: number): Promise<BookTrendPoint[]> {
    return this.repository.trend(days)
  }

  async create(input: CreateBookInput, actorId: string): Promise<Book> {
    const book = await this.repository.create(input, actorId)
    this.events.emit("book.created", { book })
    return book
  }

  async update(id: string, input: UpdateBookInput): Promise<Book> {
    const book = await this.repository.update(id, input)
    if (!book) throw new NotFoundError("Book not found")
    this.events.emit("book.updated", { book })
    return book
  }

  async delete(id: string): Promise<void> {
    const deleted = await this.repository.delete(id)
    if (!deleted) throw new NotFoundError("Book not found")
    this.events.emit("book.deleted", { id })
  }
}
