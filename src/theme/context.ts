import { createContext, useContext } from 'react'

import type { Theme, ThemeContextValue, ThemeMode } from './types'

export const THEME_STORAGE_KEY = 'mmj.theme.mode'
export const DEFAULT_THEME_MODE: ThemeMode = 'system'

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export function readStoredMode(): ThemeMode {
  if (typeof window === 'undefined') return DEFAULT_THEME_MODE
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' || stored === 'system'
      ? stored
      : DEFAULT_THEME_MODE
  } catch {
    return DEFAULT_THEME_MODE
  }
}

export function writeMode(mode: ThemeMode): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode)
  } catch {
    // Storage indisponível: o tema vale apenas nesta sessão.
  }
}

export function getSystemTheme(): Theme {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return 'light'
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

interface ThemeSnapshot {
  mode: ThemeMode
  systemTheme: Theme
}

const serverThemeSnapshot: ThemeSnapshot = {
  mode: DEFAULT_THEME_MODE,
  systemTheme: 'light',
}

let themeCache: ThemeSnapshot | null = null
const themeListeners = new Set<() => void>()
let mediaQuery: MediaQueryList | null = null

function getMediaQuery(): MediaQueryList | null {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return null
  }
  if (!mediaQuery) {
    mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  }
  return mediaQuery
}

function handleSystemChange(event: MediaQueryListEvent): void {
  const current = getThemeSnapshot()
  themeCache = {
    ...current,
    systemTheme: event.matches ? 'dark' : 'light',
  }
  themeListeners.forEach((listener) => listener())
}

export function subscribeTheme(listener: () => void): () => void {
  themeListeners.add(listener)

  const query = getMediaQuery()
  if (query && themeListeners.size === 1) {
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', handleSystemChange)
    } else {
      query.addListener(handleSystemChange)
    }
  }

  return () => {
    themeListeners.delete(listener)
    if (query && themeListeners.size === 0) {
      if (typeof query.removeEventListener === 'function') {
        query.removeEventListener('change', handleSystemChange)
      } else {
        query.removeListener(handleSystemChange)
      }
    }
  }
}

export function getThemeSnapshot(): ThemeSnapshot {
  if (!themeCache) {
    themeCache = { mode: readStoredMode(), systemTheme: getSystemTheme() }
  }
  return themeCache
}

export function getThemeServerSnapshot(): ThemeSnapshot {
  return serverThemeSnapshot
}

export function updateMode(mode: ThemeMode): void {
  themeCache = { ...getThemeSnapshot(), mode }
  writeMode(mode)
  themeListeners.forEach((listener) => listener())
}

/** Usado pelos testes para isolar cada caso do store em memória. */
export function resetThemeSnapshot(): void {
  themeCache = null
}
