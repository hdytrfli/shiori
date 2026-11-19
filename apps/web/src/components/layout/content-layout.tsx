import * as React from "react"

import { Divider } from "@/components/display/divider"

function flattenSections(children: React.ReactNode): React.ReactNode[] {
  const items: React.ReactNode[] = []

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) {
      if (child !== null && child !== undefined && typeof child !== "boolean") items.push(child)
      return
    }
    if (child.type === React.Fragment) {
      const fragment = child as React.ReactElement<{ children?: React.ReactNode }>
      items.push(...flattenSections(fragment.props.children))
      return
    }
    items.push(child)
  })

  return items
}

export function ContentLayout({
  children,
  divided = true,
}: {
  children: React.ReactNode
  divided?: boolean
}) {
  const items = flattenSections(children)

  return (
    <div className="flex flex-col gap-8">
      {items.map((item, index) => {
        return (
          <React.Fragment key={index}>
            {index > 0 && divided && <Divider className="my-0" />}
            {item}
          </React.Fragment>
        )
      })}
    </div>
  )
}
