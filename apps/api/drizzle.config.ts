import { defineConfig } from "drizzle-kit"

import { env } from "./src/config/env"
import { resolveDatabaseUrl } from "./src/lib/utils"

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: resolveDatabaseUrl(env.DATABASE_URL),
  },
  verbose: true,
  strict: true,
})
