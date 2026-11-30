import type { TranslationKey } from './catalogs'

export type Locale = 'pt-BR' | 'en'
export type Currency = 'BRL' | 'USD'
export type DateInput = Date | string | number

export interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  currency: Currency
  setCurrency: (currency: Currency) => void
  t: (
    key: TranslationKey,
    vars?: Record<string, string | number>,
  ) => string
  formatMoney: (value: number | string | null | undefined) => string
  formatDate: (value: DateInput, options?: Intl.DateTimeFormatOptions) => string
}
