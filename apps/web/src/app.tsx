import { QueryClientProvider } from "@tanstack/react-query"
import { NuqsAdapter } from "nuqs/adapters/react-router/v7"
import * as React from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/layout/app-shell"
import { ErrorBoundary } from "@/components/layout/error-boundary"
import { HoverPopoverProvider } from "@/components/overlays/hover-popover"
import { ToastProvider } from "@/components/overlays/toast"
import { AuthProvider, RequireAdmin, RequireAuth } from "@/features/auth/auth-provider"
import { ThemeProvider } from "@/features/theme/theme-provider"
import { queryClient } from "@/lib/query-client"
import { LoginPage } from "@/pages/auth/login"
import { RegisterPage } from "@/pages/auth/register"
import { BooksPage } from "@/pages/books"
import { ComponentsPage } from "@/pages/components"
import { DocsPage, DocsRedirect } from "@/pages/docs"
import { NotFoundPage } from "@/pages/errors/not-found"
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
                      <Route
                        element={
                          <RequireAuth>
                            <AppShell />
                          </RequireAuth>
                        }>
                        <Route index element={<OverviewPage />} />
                        <Route path="books" element={<BooksPage />} />
                        <Route path="components" element={<ComponentsPage />} />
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
