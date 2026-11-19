import * as React from "react"
import { Outlet, useLocation, useNavigate } from "react-router-dom"

import { PageLayout } from "@/components/layout/page-layout"
import { ResponsiveTabs } from "@/components/navigation/responsive-tabs"
import { useAuth } from "@/hooks/use-auth"

const tabs = [
  { to: "/settings", label: "General", end: true },
  { to: "/settings/shortcuts", label: "Shortcuts", admin: true },
  { to: "/settings/users", label: "Users", admin: true },
]

export function SettingsLayout() {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const items = tabs
    .filter((tab) => {
      return !tab.admin || user?.role === "admin"
    })
    .map((tab) => {
      return { value: tab.to, label: tab.label }
    })

  return (
    <PageLayout
      eyebrow="Settings"
      title="Configure Shiori."
      description="Catalog defaults, date formats, sidebar shortcuts, and account access for everyone working in this library workspace."
      tabs={
        <ResponsiveTabs
          items={items}
          value={location.pathname}
          onChange={(value) => {
            return navigate(value)
          }}
          label="Settings sections"
        />
      }>
      <Outlet />
    </PageLayout>
  )
}
