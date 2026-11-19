import * as React from "react"
import { Outlet, useLocation, useNavigate } from "react-router-dom"

import { PageLayout } from "@/components/layout/page-layout"
import { ResponsiveTabs } from "@/components/navigation/responsive-tabs"
import { catalogTabs } from "@/pages/components/catalog"

function activeTabFor(pathname: string): string {
  const segment = pathname.split("/").pop()

  for (const tab of catalogTabs) {
    if (tab.id === segment) {
      return tab.id
    }
  }

  return "foundations"
}

export function ComponentsLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const active = activeTabFor(location.pathname)

  return (
    <PageLayout
      eyebrow="Design system"
      title="The building blocks."
      description="Every primitive in the system, grouped like settings. Each item names the component and shows the variant it owns."
      tabs={
        <ResponsiveTabs
          items={catalogTabs.map((tab) => {
            return { value: tab.id, label: tab.label }
          })}
          value={active}
          onChange={(value) => {
            navigate("/components/" + value)
          }}
          label="Component sections"
        />
      }>
      <Outlet />
    </PageLayout>
  )
}
