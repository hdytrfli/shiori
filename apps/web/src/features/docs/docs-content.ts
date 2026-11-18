export interface DocEntry {
  section: string
  sectionTitle: string
  slug: string
  title: string
  description: string
  content: string
}

export interface DocSection {
  id: string
  title: string
  docs: DocEntry[]
}

const SECTIONS = [
  { id: "getting-started", title: "Getting started" },
  { id: "architecture", title: "Architecture" },
  { id: "backend", title: "Backend" },
  { id: "frontend", title: "Frontend" },
  { id: "design-system", title: "Design system" },
  { id: "operations", title: "Operations" },
  { id: "contributing", title: "Contributing" },
] as const

const SECTION_TITLES: Record<string, string> = {
  "getting-started": "Getting started",
  architecture: "Architecture",
  backend: "Backend",
  frontend: "Frontend",
  "design-system": "Design system",
  operations: "Operations",
  contributing: "Contributing",
}

const TITLE_PATTERN = /^#\s+(.+)\r?\n/
const FRONTMATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/
const DESCRIPTION_PREFIX = "description:"

const rawDocs = import.meta.glob("./content/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

function readDescription(content: string): string {
  const match = content.match(FRONTMATTER_PATTERN)
  const block = match?.[1]
  if (!block) return ""
  const line = block.split("\n").find((entry) => {
    return entry.startsWith(DESCRIPTION_PREFIX)
  })
  if (!line) return ""
  return line.slice(DESCRIPTION_PREFIX.length).trim()
}

function stripFrontmatter(content: string): string {
  return content.replace(FRONTMATTER_PATTERN, "").trimStart()
}

function readTitle(content: string): string {
  const match = content.match(TITLE_PATTERN)
  const title = match?.[1]
  if (!title) return "Untitled"
  return title.trim()
}

function readBody(content: string): string {
  return content.replace(TITLE_PATTERN, "")
}

function readSlug(file: string): string {
  return file.replace(/^\d+-/, "").replace(/\.md$/, "")
}

function buildEntry(path: string, content: string): DocEntry | null {
  const parts = path.split("/")
  const file = parts.pop() ?? ""
  const section = parts.pop() ?? ""
  const sectionTitle = SECTION_TITLES[section]
  if (!sectionTitle) return null
  const description = readDescription(content)
  const trimmed = stripFrontmatter(content)
  return {
    section,
    sectionTitle,
    slug: readSlug(file),
    title: readTitle(trimmed),
    description,
    content: readBody(trimmed),
  }
}

const entries = Object.entries(rawDocs)
  .toSorted(([left], [right]) => {
    return left.localeCompare(right)
  })
  .flatMap(([path, content]) => {
    const entry = buildEntry(path, content)
    return entry ? [entry] : []
  })

export const docsSections: DocSection[] = SECTIONS.flatMap((section) => {
  const docs = entries.filter((entry) => {
    return entry.section === section.id
  })
  if (docs.length === 0) return []
  return [{ id: section.id, title: section.title, docs }]
})

export const firstDoc = docsSections[0]?.docs[0] ?? null

export function findDoc(section: string, slug: string): DocEntry | null {
  for (const docSection of docsSections) {
    if (docSection.id !== section) continue
    for (const doc of docSection.docs) {
      if (doc.slug === slug) return doc
    }
  }
  return null
}
