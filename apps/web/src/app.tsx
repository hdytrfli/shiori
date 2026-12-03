import { QueryClientProvider } from "@tanstack/react-query"
import { NuqsAdapter } from "nuqs/adapters/react-router/v7"
import * as React from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { ErrorBoundary } from "@/components/layout/error-boundary"
import { HoverPopoverProvider } from "@/components/overlays/hover-popover"
import { ToastProvider } from "@/components/overlays/toast"
import { AppShell } from "@/features/app/app-shell"
import { AuthProvider, RequireAdmin, RequireAuth } from "@/features/auth/auth-provider"
import { ThemeProvider } from "@/features/theme/theme-provider"
import { queryClient } from "@/lib/query-client"
import { LoginPage } from "@/pages/auth/login"
import { RegisterPage } from "@/pages/auth/register"
import { BooksPage } from "@/pages/books"
import { ChartsPage } from "@/pages/components/charts"
import { ControlsPage } from "@/pages/components/controls"
import { DisplayPage } from "@/pages/components/display"
import { DragAndDropPage } from "@/pages/components/drag-and-drop"
import { FormsPage } from "@/pages/components/forms"
import { FoundationsPage } from "@/pages/components/foundations"
import { GroupsPage } from "@/pages/components/groups"
import { ComponentsLayout } from "@/pages/components/layout"
import { NavigationPage } from "@/pages/components/navigation"
import { OverlaysPage } from "@/pages/components/overlays"
import { PageLayoutsPage } from "@/pages/components/page-layouts"
import { StepperPage } from "@/pages/components/stepper"
import { SurfacesPage } from "@/pages/components/surfaces"
import { TablesPage } from "@/pages/components/tables"
import { DocsPage, DocsRedirect } from "@/pages/docs"
import { NotFoundPage } from "@/pages/errors/not-found"
import { SplitSectionsDemoPage } from "@/pages/layouts/split"
import { StackedSectionsDemoPage } from "@/pages/layouts/stacked"
import { TabbedSectionsDemoPage } from "@/pages/layouts/tabbed"
import { LogsPage } from "@/pages/logs"
import { OverviewPage } from "@/pages/overview"
import { SettingsPage } from "@/pages/settings/general"
import { SettingsLayout } from "@/pages/settings/layout"
import { ShortcutsPage } from "@/pages/settings/shortcuts"
import { UsersPage } from "@/pages/settings/users"

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <NuqsAdapter>
              <HoverPopoverProvider>
                <ToastProvider>
                  <ErrorBoundary>
                    <Routes>
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />
                      <Route path="/dnd-debug" element={<DragAndDropPage />} />
                      <Route
                        element={
                          <RequireAuth>
                            <AppShell />
                          </RequireAuth>
                        }>
                        <Route index element={<OverviewPage />} />
                        <Route path="books" element={<BooksPage />} />
                        <Route path="components" element={<ComponentsLayout />}>
                          <Route index element={<Navigate to="foundations" replace />} />
                          <Route path="foundations" element={<FoundationsPage />} />
                          <Route path="controls" element={<ControlsPage />} />
                          <Route path="forms" element={<FormsPage />} />
                          <Route path="groups" element={<GroupsPage />} />
                          <Route path="display" element={<DisplayPage />} />
                          <Route path="navigation" element={<NavigationPage />} />
                          <Route path="stepper" element={<StepperPage />} />
                          <Route path="charts" element={<ChartsPage />} />
                          <Route path="surfaces" element={<SurfacesPage />} />
                          <Route path="overlays" element={<OverlaysPage />} />
                          <Route path="tables" element={<TablesPage />} />
                          <Route path="drag-and-drop" element={<DragAndDropPage />} />
                          <Route path="layout" element={<PageLayoutsPage />} />
                        </Route>
                        <Route path="layout-demos/split" element={<SplitSectionsDemoPage />} />
                        <Route path="layout-demos/stacked" element={<StackedSectionsDemoPage />} />
                        <Route path="layout-demos/tabbed" element={<TabbedSectionsDemoPage />} />
                        <Route path="docs" element={<DocsRedirect />} />
                        <Route path="docs/:section/:doc" element={<DocsPage />} />
                        <Route
                          path="logs"
                          element={
                            <RequireAdmin>
                              <LogsPage />
                            </RequireAdmin>
                          }
                        />
                        <Route
                          path="settings"
                          element={
                            <RequireAdmin>
                              <SettingsLayout />
                            </RequireAdmin>
                          }>
                          <Route index element={<SettingsPage />} />
                          <Route path="shortcuts" element={<ShortcutsPage />} />
                          <Route path="users" element={<UsersPage />} />
                        </Route>
                        <Route path="users" element={<Navigate to="/settings/users" replace />} />
                        <Route path="*" element={<NotFoundPage />} />
                      </Route>
                    </Routes>
                  </ErrorBoundary>
                </ToastProvider>
              </HoverPopoverProvider>
            </NuqsAdapter>
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
