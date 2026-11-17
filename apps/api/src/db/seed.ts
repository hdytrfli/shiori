import { randomUUID } from "node:crypto"

import { DEFAULT_SETTINGS } from "@shiori/shared"
import { eq } from "drizzle-orm"

import { db } from "@/db/client"
import { books, settings, shortcuts, users } from "@/db/schema"
import { nowIso } from "@/lib/utils"

type SeedBook = {
  title: string
  author: string
  isbn: string
  publishedYear: number
  status: "available" | "borrowed" | "lost" | "archived"
  rating: number
}

const BOOK_SEEDS: SeedBook[] = [
  {
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    isbn: "9780756404741",
    publishedYear: 2007,
    status: "available",
    rating: 5,
  },
  {
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    isbn: "9780062316097",
    publishedYear: 2011,
    status: "borrowed",
    rating: 4,
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    isbn: "9781786892737",
    publishedYear: 2020,
    status: "available",
    rating: 4,
  },
  {
    title: "Project Hail Mary",
    author: "Andy Weir",
    isbn: "9780593135204",
    publishedYear: 2021,
    status: "borrowed",
    rating: 5,
  },
  {
    title: "Klara and the Sun",
    author: "Kazuo Ishiguro",
    isbn: "9780571364886",
    publishedYear: 2021,
    status: "available",
    rating: 4,
  },
  {
    title: "Educated",
    author: "Tara Westover",
    isbn: "9780399590504",
    publishedYear: 2018,
    status: "available",
    rating: 5,
  },
  {
    title: "The Song of Achilles",
    author: "Madeline Miller",
    isbn: "9780062060624",
    publishedYear: 2011,
    status: "borrowed",
    rating: 5,
  },
  {
    title: "Circe",
    author: "Madeline Miller",
    isbn: "9780316556347",
    publishedYear: 2018,
    status: "available",
    rating: 4,
  },
  {
    title: "Piranesi",
    author: "Susanna Clarke",
    isbn: "9781635575637",
    publishedYear: 2020,
    status: "available",
    rating: 5,
  },
  {
    title: "The Thursday Murder Club",
    author: "Richard Osman",
    isbn: "9780241425442",
    publishedYear: 2020,
    status: "available",
    rating: 3,
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    isbn: "9780441172719",
    publishedYear: 1965,
    status: "borrowed",
    rating: 5,
  },
  {
    title: "Neuromancer",
    author: "William Gibson",
    isbn: "9780441569595",
    publishedYear: 1984,
    status: "lost",
    rating: 3,
  },
  {
    title: "The Left Hand of Darkness",
    author: "Ursula K. Le Guin",
    isbn: "9780441478125",
    publishedYear: 1969,
    status: "available",
    rating: 5,
  },
  {
    title: "Beloved",
    author: "Toni Morrison",
    isbn: "9781400033416",
    publishedYear: 1987,
    status: "available",
    rating: 4,
  },
  {
    title: "One Hundred Years of Solitude",
    author: "Gabriel García Márquez",
    isbn: "9780060883287",
    publishedYear: 1967,
    status: "borrowed",
    rating: 5,
  },
  {
    title: "Norwegian Wood",
    author: "Haruki Murakami",
    isbn: "9780375704024",
    publishedYear: 1987,
    status: "available",
    rating: 4,
  },
  {
    title: "The Remains of the Day",
    author: "Kazuo Ishiguro",
    isbn: "9780679731726",
    publishedYear: 1989,
    status: "available",
    rating: 5,
  },
  {
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    isbn: "9780553380163",
    publishedYear: 1988,
    status: "archived",
    rating: 4,
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    isbn: "9780465050659",
    publishedYear: 1988,
    status: "available",
    rating: 4,
  },
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    isbn: "9780374533557",
    publishedYear: 2011,
    status: "borrowed",
    rating: 4,
  },
]

async function seedBooks(): Promise<void> {
  const marker = await db.select().from(settings).where(eq(settings.key, "books_seeded")).limit(1)
  if (marker.length > 0) return

  const adminRows = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.role, "admin"))
    .limit(1)
  const createdBy = adminRows[0]?.id ?? null
  const day = 24 * 60 * 60 * 1000
  const startedAt = Date.now()

  const rows = BOOK_SEEDS.map((book, index) => {
    const timestamp = new Date(startedAt - index * day).toISOString()
    return {
      id: randomUUID(),
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      status: book.status,
      publishedYear: book.publishedYear,
      rating: book.rating,
      createdBy,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
  })

  await db.insert(books).values(rows)
  await db.insert(settings).values({
    key: "books_seeded",
    value: "true",
    updatedAt: nowIso(),
  })
}

export async function seed(): Promise<void> {
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await db
      .insert(settings)
      .values({ key, value: String(value), updatedAt: nowIso() })
      .onConflictDoNothing()
  }

  const seeded = await db
    .select()
    .from(settings)
    .where(eq(settings.key, "shortcuts_seeded"))
    .limit(1)
  if (seeded.length === 0) {
    const timestamp = nowIso()
    const defaults = [
      { title: "Catalog", url: "/books", adminOnly: false },
      { title: "Components", url: "/components", adminOnly: false },
      { title: "Users", url: "/users", adminOnly: true },
      { title: "Settings", url: "/settings", adminOnly: true },
    ]
    for (const shortcut of defaults) {
      await db.insert(shortcuts).values({
        id: randomUUID(),
        title: shortcut.title,
        url: shortcut.url,
        adminOnly: shortcut.adminOnly,
        createdAt: timestamp,
        updatedAt: timestamp,
      })
    }
    await db.insert(settings).values({
      key: "shortcuts_seeded",
      value: "true",
      updatedAt: timestamp,
    })
  }

  await seedBooks()
}
