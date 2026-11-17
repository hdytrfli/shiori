import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core"

export const users = sqliteTable(
  "users",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull().unique(),
    name: text("name").notNull(),
    passwordHash: text("password_hash").notNull(),
    role: text("role", { enum: ["admin", "member"] })
      .notNull()
      .default("member"),
    createdAt: text("created_at").notNull(),
    updatedAt: text("updated_at").notNull(),
  },
  (table) => {
    return [index("users_email_idx").on(table.email)]
  },
)

export const refreshTokens = sqliteTable(
  "refresh_tokens",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(
        () => {
          return users.id
        },
        { onDelete: "cascade" },
      ),
    tokenHash: text("token_hash").notNull().unique(),
    expiresAt: text("expires_at").notNull(),
    revokedAt: text("revoked_at"),
    createdAt: text("created_at").notNull(),
  },
  (table) => {
    return [index("refresh_tokens_user_idx").on(table.userId)]
  },
)

export const books = sqliteTable(
  "books",
  {
    id: text("id").primaryKey(),
    title: text("title").notNull(),
    author: text("author").notNull(),
    isbn: text("isbn"),
    status: text("status", {
      enum: ["available", "borrowed", "lost", "archived"],
    })
      .notNull()
      .default("available"),
    publishedYear: integer("published_year"),
    rating: integer("rating").notNull().default(0),
    createdBy: text("created_by").references(
      () => {
        return users.id
      },
      {
        onDelete: "set null",
      },
    ),
    createdAt: text("created_at").notNull(),
    updatedAt: text("updated_at").notNull(),
  },
  (table) => {
    return [
      index("books_status_idx").on(table.status),
      index("books_updated_idx").on(table.updatedAt),
    ]
  },
)

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: text("updated_at").notNull(),
})

export const shortcuts = sqliteTable("shortcuts", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  url: text("url").notNull(),
  adminOnly: integer("admin_only", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
})

export const logs = sqliteTable(
  "logs",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    createdAt: text("created_at").notNull(),
    level: text("level", { enum: ["DEBUG", "INFO", "WARNING", "ERROR"] })
      .notNull()
      .default("INFO"),
    source: text("source").notNull(),
    message: text("message").notNull(),
    detail: text("detail"),
    actor: text("actor"),
    context: text("context"),
  },
  (table) => {
    return [index("logs_created_idx").on(table.createdAt)]
  },
)

export type UserRow = typeof users.$inferSelect
export type BookRow = typeof books.$inferSelect
export type RefreshTokenRow = typeof refreshTokens.$inferSelect
export type SettingRow = typeof settings.$inferSelect
export type LogRow = typeof logs.$inferSelect
export type ShortcutRow = typeof shortcuts.$inferSelect
