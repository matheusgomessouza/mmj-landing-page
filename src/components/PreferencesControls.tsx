import { MdDarkMode, MdLightMode } from 'react-icons/md'

import { useI18n } from '@/i18n'
import { useTheme } from '@/theme'

const controlClassName =
  'rounded-md border border-line bg-surface px-2 py-1 text-xs font-medium text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

/** Seletor de idioma e moeda, sem posicionamento de layout. */
export function LanguageCurrencySelectors() {
  const { locale, setLocale, currency, setCurrency, t } = useI18n()

  return (
    <>
      <select
        id="landing-language-select"
        aria-label={t('common.selectLanguage')}
        className={controlClassName}
        value={locale}
        onChange={(event) => setLocale(event.target.value as typeof locale)}
      >
        <option value="pt-BR">{t('common.localePTBR')}</option>
        <option value="en">{t('common.localeEN')}</option>
      </select>
      <select
        id="landing-currency-select"
        aria-label={t('common.selectCurrency')}
        className={controlClassName}
        value={currency}
        onChange={(event) => setCurrency(event.target.value as typeof currency)}
      >
        <option value="BRL">{t('common.currencyBRL')}</option>
        <option value="USD">{t('common.currencyUSD')}</option>
      </select>
    </>
  )
}

/** Alternador de tema, sem posicionamento de layout. */
export function ThemeToggle() {
  const { theme, setMode } = useTheme()
  const { t } = useI18n()
  const label =
    theme === 'dark' ? t('common.switchToLight') : t('common.switchToDark')

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={theme === 'dark'}
      onClick={() => setMode(theme === 'dark' ? 'light' : 'dark')}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {theme === 'dark' ? (
        <MdLightMode size={16} aria-hidden="true" />
      ) : (
        <MdDarkMode size={16} aria-hidden="true" />
      )}
    </button>
  )
}
