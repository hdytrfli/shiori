import * as React from "react"
import { NavLink, Navigate, useNavigate, useParams } from "react-router-dom"

import { DropdownSelect } from "@/components/dropdown"
import { PageLayout } from "@/components/layout/page-layout"
import { docsSections, findDoc, firstDoc } from "@/features/docs/docs-content"
import { Markdown } from "@/features/docs/markdown"
import { NotFoundPage } from "@/features/errors/not-found-page"
import { cn } from "@/lib/format"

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

  const title = entry?.title ?? ""

  React.useEffect(() => {
    if (!title) return
    document.title = title + " · Shiori"
    window.scrollTo({ top: 0 })
  }, [title])

  if (!entry) return <NotFoundPage />

  return (
    <PageLayout
      eyebrow="Documentation"
      title={entry.title}
      description={entry.description}
      maxWidth="narrow">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
        <div className="lg:hidden">
          <DropdownSelect
            value={currentValue}
            onChange={(value) => {
              navigate("/docs/" + value)
            }}
            options={docOptions}
          />
        </div>
        <nav
          className="hidden lg:sticky lg:top-6 lg:block lg:max-h-svh lg:overflow-y-auto"
          aria-label="Documentation">
          {docsSections.map((docSection) => {
            return (
              <div key={docSection.id} className="mt-6 first:mt-0">
                <div className="px-2 text-xs font-medium text-ink-muted">{docSection.title}</div>
                <ul className="mt-1 space-y-0.5">
                  {docSection.docs.map((doc) => {
                    return (
                      <li key={doc.slug}>
                        <NavLink
                          to={"/docs/" + docSection.id + "/" + doc.slug}
                          className={({ isActive }) => {
                            const styles = cn("block rounded-md px-2 py-1.5 text-sm transition", {
                              "bg-surface-muted font-medium text-ink": isActive,
                              "text-ink-muted hover:bg-surface-muted hover:text-ink": !isActive,
                            })
                            return styles
                          }}>
                          {doc.title}
                        </NavLink>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </nav>
        <article className="min-w-0">
          <Markdown>{entry.content}</Markdown>
        </article>
      </div>
    </PageLayout>
  )
}
