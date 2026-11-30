export type Theme = 'light' | 'dark'
export type ThemeMode = 'system' | 'light' | 'dark'

export interface ThemeContextValue {
  theme: Theme
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
}
