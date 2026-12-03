import * as React from "react"
import { Navigate, useNavigate, useParams } from "react-router-dom"

import { DropdownSelect } from "@/components/forms/dropdown-select"
import { Heading } from "@/components/foundations/heading"
import { TreeMenu, TreeMenuItem } from "@/components/navigation/tree-menu"
import { docsSections, findDoc, firstDoc } from "@/features/docs/docs-content"
import { Markdown } from "@/features/docs/markdown"
import { NotFoundPage } from "@/pages/errors/not-found"

const docOptions = docsSections.flatMap((section) => {
  return section.docs.map((doc) => {
    return {
      value: section.id + "/" + doc.slug,
      label: doc.title,
      group: section.title,
    }
  })
})

export function DocsRedirect() {
  if (!firstDoc) return <NotFoundPage />
  const path = "/docs/" + firstDoc.section + "/" + firstDoc.slug
  return <Navigate to={path} replace />
}

export function DocsPage() {
  const params = useParams()
  const navigate = useNavigate()
  const section = params.section ?? ""
  const slug = params.doc ?? ""
  const entry = findDoc(section, slug)
  const currentValue = section + "/" + slug
  const articleRef = React.useRef<HTMLElement>(null)
  const [openSections, setOpenSections] = React.useState<string[]>(() => {
    const initial = ["getting-started", "architecture"]
    if (section && !initial.includes(section)) initial.push(section)
    return initial
  })

  const title = entry?.title ?? ""

  React.useEffect(() => {
    setOpenSections((current) => {
      if (!section || current.includes(section)) return current
      return [...current, section]
    })
  }, [section])

  React.useEffect(() => {
    if (!title) return
    document.title = title + " · Shiori"
    window.scrollTo({ top: 0 })
    articleRef.current?.scrollTo({ top: 0 })
  }, [title])

  if (!entry) return <NotFoundPage />

  return (
    <div className="shiori-docs-layout flex flex-col py-10">
      <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col gap-8">
        <Heading
          size="page"
          label="Documentation"
          title={entry.title}
          excerpt={entry.description}
          className="mb-0"
        />
        <div className="flex min-h-0 flex-1 flex-col gap-6 lg:flex-row lg:gap-8">
          <nav
            className="hidden lg:block lg:min-h-0 lg:w-56 lg:shrink-0 lg:overflow-y-auto"
            aria-label="Documentation">
            <TreeMenu
              open={openSections}
              onOpenChange={setOpenSections}
              activeValue={currentValue}
              aria-label="Documentation sections">
              {docsSections.map((docSection) => {
                return (
                  <TreeMenuItem key={docSection.id} value={docSection.id} label={docSection.title}>
                    {docSection.docs.map((doc) => {
                      return (
                        <TreeMenuItem
                          key={doc.slug}
                          value={docSection.id + "/" + doc.slug}
                          label={doc.title}
                          onSelect={() => {
                            navigate("/docs/" + docSection.id + "/" + doc.slug)
                          }}
                        />
                      )
                    })}
                  </TreeMenuItem>
                )
              })}
            </TreeMenu>
          </nav>
          <div className="flex min-h-0 flex-1 flex-col gap-6">
            <div className="lg:hidden">
              <DropdownSelect
                value={currentValue}
                onChange={(value) => {
                  navigate("/docs/" + value)
                }}
                options={docOptions}
              />
            </div>
            <article ref={articleRef} className="min-h-0 flex-1 overflow-y-auto">
              <Markdown>{entry.content}</Markdown>
            </article>
          </div>
        </div>
      </div>
    </div>
  )
}
