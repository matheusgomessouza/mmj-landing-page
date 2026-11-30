import Link from 'next/link'

import { useI18n } from '@/i18n'

export default function CTA() {
  const { t } = useI18n()

  return (
    <div className="bg-brand-soft">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
        <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
          <span className="block">{t('landing.ctaTitleLine1')}</span>
          <span className="block text-brand-deep dark:text-brand-accent">
            {t('landing.ctaTitleLine2')}
          </span>
        </h2>
        <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
          <div className="inline-flex rounded-md shadow">
            <Link
              href="#"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white gradient-bg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {t('landing.ctaPrimary')}
            </Link>
          </div>
          <div className="ml-3 inline-flex rounded-md shadow">
            <Link
              href="#"
              className="inline-flex items-center justify-center px-5 py-3 border border-line text-base font-medium rounded-md text-primary bg-surface hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {t('landing.ctaSecondary')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
