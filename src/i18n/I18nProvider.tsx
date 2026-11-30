import { type ReactNode, useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'

import type { TranslationKey } from './catalogs'
import {
  formatDate as formatDateValue,
  formatMoney as formatMoneyValue,
  getPreferencesServerSnapshot,
  getPreferencesSnapshot,
  I18nContext,
  subscribePreferences,
  translateMessage,
  updatePreferences,
} from './context'
import type { Currency, DateInput, I18nContextValue, Locale } from './types'

export function I18nProvider({ children }: { children: ReactNode }) {
  // useSyncExternalStore usa o snapshot do servidor (PT-BR/BRL) na hidratação
  // e troca para a preferência persistida logo após, sem divergência de markup.
  const { locale, currency } = useSyncExternalStore(
    subscribePreferences,
    getPreferencesSnapshot,
    getPreferencesServerSnapshot,
  )

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((nextLocale: Locale) => {
    updatePreferences({ locale: nextLocale })
  }, [])

  const setCurrency = useCallback((nextCurrency: Currency) => {
    updatePreferences({ currency: nextCurrency })
  }, [])

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) =>
      translateMessage(locale, key, vars),
    [locale],
  )

  const formatMoney = useCallback(
    (value: number | string | null | undefined) =>
      formatMoneyValue(value, locale, currency),
    [currency, locale],
  )

  const formatDate = useCallback(
    (value: DateInput, options?: Intl.DateTimeFormatOptions) =>
      formatDateValue(value, locale, options),
    [locale],
  )

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      currency,
      setCurrency,
      t,
      formatMoney,
      formatDate,
    }),
    [currency, formatDate, formatMoney, locale, setCurrency, setLocale, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
