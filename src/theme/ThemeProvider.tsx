import { type ReactNode, useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'

import {
  getThemeServerSnapshot,
  getThemeSnapshot,
  subscribeTheme,
  ThemeContext,
  updateMode,
} from './context'
import type { Theme, ThemeContextValue, ThemeMode } from './types'

export function ThemeProvider({ children }: { children: ReactNode }) {
  // O snapshot do servidor é system/light; após a hidratação o snapshot do
  // cliente traz o modo persistido e a preferência do sistema.
  const { mode, systemTheme } = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  )
  const theme: Theme = mode === 'system' ? systemTheme : mode

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  }, [theme])

  const setMode = useCallback((nextMode: ThemeMode) => {
    updateMode(nextMode)
  }, [])

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, mode, setMode }),
    [mode, setMode, theme],
  )

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}
