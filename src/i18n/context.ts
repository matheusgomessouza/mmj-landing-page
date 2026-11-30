import { createContext, useContext } from 'react'

import { catalogs, translate } from './catalogs'
import type { TranslationKey } from './catalogs'
import type {
  Currency,
  DateInput,
  I18nContextValue,
  Locale,
} from './types'

export const I18N_STORAGE_KEYS = {
  locale: 'mmj.locale',
  currency: 'mmj.currency',
} as const

export const DEFAULT_LOCALE: Locale = 'pt-BR'
export const DEFAULT_CURRENCY: Currency = 'BRL'
export const APP_TIME_ZONE = 'America/Sao_Paulo'

export const I18nContext = createContext<I18nContextValue | null>(null)

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}

export function readLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE
  try {
    const stored = window.localStorage.getItem(I18N_STORAGE_KEYS.locale)
    return stored === 'en' || stored === 'pt-BR' ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

export function readCurrency(): Currency {
  if (typeof window === 'undefined') return DEFAULT_CURRENCY
  try {
    const stored = window.localStorage.getItem(I18N_STORAGE_KEYS.currency)
    return stored === 'USD' || stored === 'BRL' ? stored : DEFAULT_CURRENCY
  } catch {
    return DEFAULT_CURRENCY
  }
}

export function writeLocale(locale: Locale): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(I18N_STORAGE_KEYS.locale, locale)
  } catch {
    // Storage indisponível: a preferência vale apenas nesta sessão.
  }
}

export function writeCurrency(currency: Currency): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(I18N_STORAGE_KEYS.currency, currency)
  } catch {
    // Storage indisponível: a preferência vale apenas nesta sessão.
  }
}

interface Preferences {
  locale: Locale
  currency: Currency
}

const serverPreferences: Preferences = {
  locale: DEFAULT_LOCALE,
  currency: DEFAULT_CURRENCY,
}

let preferencesCache: Preferences | null = null
const preferencesListeners = new Set<() => void>()

export function subscribePreferences(listener: () => void): () => void {
  preferencesListeners.add(listener)
  return () => {
    preferencesListeners.delete(listener)
  }
}

export function getPreferencesSnapshot(): Preferences {
  if (!preferencesCache) {
    preferencesCache = { locale: readLocale(), currency: readCurrency() }
  }
  return preferencesCache
}

export function getPreferencesServerSnapshot(): Preferences {
  return serverPreferences
}

/** Usado pelos testes para isolar cada caso do store em memória. */
export function resetPreferencesSnapshot(): void {
  preferencesCache = null
}

export function updatePreferences(next: Partial<Preferences>): void {
  const current = getPreferencesSnapshot()
  preferencesCache = { ...current, ...next }
  if (next.locale !== undefined) writeLocale(preferencesCache.locale)
  if (next.currency !== undefined) writeCurrency(preferencesCache.currency)
  preferencesListeners.forEach((listener) => listener())
}

function intlLocale(locale: Locale): string {
  return locale === 'pt-BR' ? 'pt-BR' : 'en-US'
}

function parseAmount(value: number | string | null | undefined): number {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0
  if (value === null || value === undefined) return 0

  const cleaned = String(value).replace(/[^\d,.-]/g, '')
  if (!cleaned) return 0

  const lastComma = cleaned.lastIndexOf(',')
  const lastDot = cleaned.lastIndexOf('.')
  const normalized =
    lastComma > lastDot
      ? cleaned.replace(/\./g, '').replace(',', '.')
      : cleaned.replace(/,/g, '')
  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : 0
}

export function formatMoney(
  value: number | string | null | undefined,
  locale: Locale,
  currency: Currency,
): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(parseAmount(value))
}

export function formatDate(
  value: DateInput,
  locale: Locale,
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat(intlLocale(locale), {
    ...options,
    timeZone: APP_TIME_ZONE,
  }).format(date)
}

export function translateMessage(
  locale: Locale,
  key: TranslationKey,
  vars?: Record<string, string | number>,
): string {
  return translate(catalogs[locale], key, vars)
}
