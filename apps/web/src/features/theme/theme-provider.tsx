import * as React from "react"

import { ThemeContext, type Theme, type ThemeContextValue } from "@/hooks/use-theme"

const THEME_KEY = "shiori_theme"

function initialTheme(): Theme {
  if (typeof document === "undefined") return "light"
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light"
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>(initialTheme)
  const timer = React.useRef<number | null>(null)

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  React.useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
      document.documentElement.classList.remove("theme-switching")
    }
  }, [])

  const setTheme = (next: Theme) => {
    const root = document.documentElement
    root.classList.add("theme-switching")
    void root.offsetWidth
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      timer.current = null
      root.classList.remove("theme-switching")
    }, 450)
    setThemeState(next)
  }

  const value: ThemeContextValue = {
    theme,
    setTheme,
    toggleTheme: () => {
      return setTheme(theme === "dark" ? "light" : "dark")
    },
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
