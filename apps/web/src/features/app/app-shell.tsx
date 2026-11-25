import { useQuery } from "@tanstack/react-query"
import {
  Astroid,
  Settings2,
  BookMarked,
  BookOpen,
  ChevronDown,
  LayoutGrid,
  Link2,
  LogOut,
  Menu,
  Moon,
  PlantPot,
  Scroll,
  Sun,
  Users,
  X,
} from "lucide-react"
import * as React from "react"
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom"

import { Button } from "@/components/controls/button"
import { Switch } from "@/components/forms/switch"
import { Avatar, AvatarBadge } from "@/components/foundations/avatar"
import { TextLink } from "@/components/foundations/text-link"
import { NavDrawer } from "@/components/navigation/nav-drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/overlays/dropdown"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { useAuth } from "@/hooks/use-auth"
import { useServerEvents } from "@/hooks/use-server-events"
import { useTheme } from "@/hooks/use-theme"
import { api } from "@/lib/api"

const navigation = [
  { name: "Overview", href: "/", icon: LayoutGrid, end: true },
  { name: "Books", href: "/books", icon: BookOpen },
  { name: "Components", href: "/components", icon: Astroid },
  { name: "Documentation", href: "/docs", icon: BookMarked },
  { name: "Activity log", href: "/logs", icon: Scroll, admin: true },
  { name: "Settings", href: "/settings", icon: Settings2, admin: true },
]

function AppBrand({ action }: { action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 px-2 py-1.5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-md bg-canvas text-ink">
          <PlantPot className="size-5" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink">Shiori</span>
          <span className="block text-xs text-ink-muted">book workspace</span>
        </span>
      </div>
      {action}
    </div>
  )
}

function SidebarContent({
  onNavigate,
  onClose,
}: {
  onNavigate?: () => void
  onClose?: () => void
}) {
  const { user, logout } = useAuth()
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()
  const shortcutsQuery = useQuery({ queryKey: ["shortcuts"], queryFn: api.shortcuts.list })
  const statsQuery = useQuery({ queryKey: ["book-stats"], queryFn: api.books.stats })
  const availableBooks = statsQuery.data?.available ?? 0
  const borrowedBooks = statsQuery.data?.borrowed ?? 0
  const overdueBooks = statsQuery.data?.overdue ?? 0

  const links = navigation.filter((item) => {
    return !item.admin || user?.role === "admin"
  })
  const shortcuts = (shortcutsQuery.data ?? []).filter((shortcut) => {
    return !shortcut.adminOnly || user?.role === "admin"
  })

  return (
    <div className="flex h-full flex-col gap-y-6">
      <AppBrand
        action={
          onClose ? (
            <Button
              variant="ghost"
              shape="icon"
              size="sm"
              tooltip="Close navigation"
              onClick={onClose}
              aria-label="Close navigation">
              <X className="size-4" aria-hidden="true" />
            </Button>
          ) : undefined
        }
      />

      <div className="flex flex-1 flex-col space-y-8">
        <ul role="list" className="space-y-0.5">
          {links.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.href}
                end={"end" in item ? item.end : false}
                onClick={onNavigate}
                className={({ isActive }) => {
                  return (
                    "flex items-center gap-x-2.5 rounded-md px-2 py-1.5 text-sm font-medium transition hover:bg-surface-muted " +
                    (isActive ? "text-ink" : "text-ink-muted")
                  )
                }}>
                <item.icon className="size-4 shrink-0" aria-hidden="true" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div>
          <span className="px-2 text-xs leading-6 font-medium text-ink-muted">Shortcuts</span>
          <ul aria-label="shortcuts" role="list" className="mt-1 space-y-0.5">
            {shortcuts.map((shortcut) => {
              const external =
                shortcut.url.startsWith("http://") || shortcut.url.startsWith("https://")
              const className =
                "flex items-center gap-x-2.5 rounded-md px-2 py-1.5 text-sm font-medium text-ink-muted transition hover:bg-surface-muted hover:text-ink"
              const content = (
                <React.Fragment>
                  <Link2 className="size-4 shrink-0" aria-hidden="true" />
                  {shortcut.title}
                </React.Fragment>
              )
              return (
                <li key={shortcut.id}>
                  {external ? (
                    <a
                      href={shortcut.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={onNavigate}
                      className={className}>
                      {content}
                    </a>
                  ) : (
                    <NavLink to={shortcut.url} onClick={onNavigate} className={className}>
                      {content}
                    </NavLink>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <div>
          <span className="px-2 text-xs leading-6 font-medium text-ink-muted">Actions</span>
          <div className="mt-1 flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-ink-muted">
            <span className="flex items-center gap-x-2.5">
              {theme === "dark" ? <Moon className="size-4" /> : <Sun className="size-4" />}
              Dark mode
            </span>
            <Switch
              checked={theme === "dark"}
              onChange={(checked) => {
                return setTheme(checked ? "dark" : "light")
              }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Card>
          <CardBody>
            <div className="text-xs font-medium text-ink-muted">Library</div>
            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Available
                </span>
                <span className="text-ink tabular-nums">{availableBooks}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <span className="size-1.5 rounded-full bg-sky-500" aria-hidden="true" />
                  Borrowed
                </span>
                <span className="text-ink tabular-nums">{borrowedBooks}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                  <span className="size-1.5 rounded-full bg-rose-600" aria-hidden="true" />
                  Late to return
                </span>
                <span className="text-ink tabular-nums">{overdueBooks}</span>
              </div>
            </div>
          </CardBody>
          <CardFooter className="flex items-center justify-end text-xs">
            <TextLink asChild>
              <Link to="/settings" onClick={onNavigate}>
                Settings
              </Link>
            </TextLink>
          </CardFooter>
        </Card>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-auto w-full justify-start gap-2 px-2 py-1.5 text-left">
              <AvatarBadge status="online">
                <Avatar name={user?.name ?? "User"} />
              </AvatarBadge>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink">{user?.name}</span>
                <span className="block text-xs text-ink-muted">
                  {user?.role === "admin" ? "Administrator" : "Member"}
                </span>
              </span>
              <ChevronDown className="size-4 shrink-0 text-ink-muted" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-64"
            footer={
              <DropdownMenuFooter>
                {user?.role === "admin" ? "Administrator" : "Member"}
              </DropdownMenuFooter>
            }>
            <div className="flex items-center gap-3 p-2">
              <AvatarBadge status="online">
                <Avatar name={user?.name ?? "User"} />
              </AvatarBadge>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">{user?.name}</p>
                <p className="truncate text-xs text-ink-muted">{user?.email}</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            {user?.role === "admin" && (
              <React.Fragment>
                <DropdownMenuItem
                  icon={<Settings2 className="size-4" />}
                  onSelect={() => {
                    onNavigate?.()
                    navigate("/settings")
                  }}>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem
                  icon={<Users className="size-4" />}
                  onSelect={() => {
                    onNavigate?.()
                    navigate("/settings/users")
                  }}>
                  Users
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </React.Fragment>
            )}
            <DropdownMenuItem
              icon={<LogOut className="size-4" />}
              onSelect={() => {
                onNavigate?.()
                void logout()
              }}>
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

function pageTitle(pathname: string): string {
  if (pathname === "/") return "Overview"
  if (pathname.startsWith("/books")) return "Books"
  if (pathname.startsWith("/components")) return "Components"
  if (pathname.startsWith("/logs")) return "Activity log"
  if (pathname.startsWith("/settings/shortcuts")) return "Shortcuts"
  if (pathname.startsWith("/settings/users")) return "Users"
  if (pathname.startsWith("/settings")) return "Settings"
  return "Shiori"
}

export function AppShell() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = React.useState(false)
  useServerEvents()

  React.useEffect(() => {
    const isDocs = location.pathname.startsWith("/docs")
    if (!isDocs) {
      const title = pageTitle(location.pathname)
      document.title = title + " · Shiori"
    }
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <div className="mx-auto min-h-screen max-w-7xl">
      <div className="sticky top-0 z-30 bg-canvas p-4 lg:hidden">
        <AppBrand
          action={
            <Button
              variant="ghost"
              shape="icon"
              size="sm"
              tooltip="Open navigation"
              onClick={() => {
                return setMobileOpen(true)
              }}>
              <Menu className="size-4" aria-hidden="true" />
            </Button>
          }
        />
      </div>

      <NavDrawer open={mobileOpen} onOpenChange={setMobileOpen} footer="Shiori · book workspace">
        <SidebarContent
          onNavigate={() => {
            return setMobileOpen(false)
          }}
          onClose={() => {
            return setMobileOpen(false)
          }}
        />
      </NavDrawer>

      <div className="lg:flex">
        <nav className="hidden lg:sticky lg:top-0 lg:z-40 lg:flex lg:h-screen lg:w-72 lg:min-w-72 lg:shrink-0 lg:flex-col">
          <aside className="flex grow flex-col overflow-y-auto border-r border-line bg-canvas p-4">
            <SidebarContent />
          </aside>
        </nav>

        <main className="min-w-0 flex-1">
          <div className="px-4 sm:px-6 lg:px-10">
            <React.Suspense fallback={<div className="text-sm text-ink-muted">Loading…</div>}>
              <Outlet />
            </React.Suspense>
          </div>
        </main>
      </div>
    </div>
  )
}
