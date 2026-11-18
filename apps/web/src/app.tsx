import { QueryClientProvider } from "@tanstack/react-query"
import { NuqsAdapter } from "nuqs/adapters/react-router/v7"
import * as React from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { ErrorBoundary } from "@/components/feedback/error-boundary"
import { ToastProvider } from "@/components/feedback/toast"
import { AppShell } from "@/components/layout/app-shell"
import { HoverPopoverProvider } from "@/components/tremor/hover-popover"
import { AuthProvider, RequireAdmin, RequireAuth } from "@/features/auth/auth-provider"
import { LoginPage } from "@/features/auth/login-page"
import { RegisterPage } from "@/features/auth/register-page"
import { BooksPage } from "@/features/books/books-page"
import { DocsPage, DocsRedirect } from "@/features/docs/docs-page"
import { NotFoundPage } from "@/features/errors/not-found-page"
import { LogsPage } from "@/features/logs/logs-page"
import { OverviewPage } from "@/features/overview/overview-page"
import { SettingsLayout } from "@/features/settings/settings-layout"
import { SettingsPage } from "@/features/settings/settings-page"
import { ShortcutsPage } from "@/features/shortcuts/shortcuts-page"
import { ComponentsPage } from "@/features/showcase/components-page"
import { ThemeProvider } from "@/features/theme/theme-provider"
import { UsersPage } from "@/features/users/users-page"
import { queryClient } from "@/lib/query-client"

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
