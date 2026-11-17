import { mkdirSync } from "node:fs"
import path from "node:path"

/**
 * Absolute path to the pnpm workspace root.
 */
export const workspaceRoot = path.resolve(process.cwd(), "../..")

/**
 * Current timestamp as an ISO 8601 string.
 */
export function nowIso(): string {
  return new Date().toISOString()
}

/**
 * Replaces printf-style placeholders in a template with the given values.
 */
export function fmt(template: string, ...values: unknown[]): string {
  let index = 0

  return template.replace(/%[sdfj%]/g, (token) => {
    if (token === "%%") return "%"
    if (index >= values.length) return token

    const value = values[index]
    index += 1

    if (token === "%d") return String(Math.trunc(Number(value)))
    if (token === "%f") return String(Number(value))
    if (token === "%j") return JSON.stringify(value)
    return String(value)
  })
}

/**
 * Resolves a relative file URL against the workspace root and ensures its directory exists.
 */
export function resolveDatabaseUrl(value: string): string {
  const isRelativeFileUrl = value.startsWith("file:./")
  if (!isRelativeFileUrl) return value

  const relativePath = value.slice("file:".length)
  const filePath = path.resolve(workspaceRoot, relativePath)
  const directory = path.dirname(filePath)
  mkdirSync(directory, { recursive: true })

  return fmt("file:%s", filePath)
}
