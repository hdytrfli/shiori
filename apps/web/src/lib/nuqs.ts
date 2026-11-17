import { createParser } from "nuqs"

export function parseAsCommaList(defaultValue: string[] = []) {
  return createParser<string[]>({
    parse(value) {
      if (!value) return null
      if (value === "all") return []
      return value
        .split(",")
        .map((item) => {
          return item.trim()
        })
        .filter(Boolean)
    },
    serialize(value) {
      return value.length > 0 ? value.join(",") : "all"
    },
  }).withDefault(defaultValue)
}
