import { createClient, type Config } from "@libsql/client"
import { drizzle } from "drizzle-orm/libsql"

import { env } from "@/config/env"
import * as schema from "@/db/schema"
import { resolveDatabaseUrl } from "@/lib/utils"

const databaseUrl = resolveDatabaseUrl(env.DATABASE_URL)
const config: Config = {
  url: databaseUrl,
  authToken: env.DATABASE_AUTH_TOKEN,
}

export const libsql = createClient(config)
export const db = drizzle(libsql, { schema })
export type Database = typeof db
