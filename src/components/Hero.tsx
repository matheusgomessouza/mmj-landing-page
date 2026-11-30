import Image from 'next/image'
import Link from 'next/link'

import { useI18n } from '@/i18n'

export default function Hero() {
  const { t } = useI18n()

  return (
    <div className="bg-surface pt-24 pb-12 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <h1 className="text-4xl tracking-tight font-extrabold text-primary sm:text-5xl md:text-6xl">
              <span className="block">{t('landing.heroTitleLine1')}</span>
              <span className="block text-brand-deep dark:text-brand-accent">
                {t('landing.heroTitleLine2')}
              </span>
            </h1>
            <p className="mt-3 text-base text-secondary sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              {t('landing.heroSubtitle')}
            </p>
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <Link
                    href="#"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white gradient-bg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:py-4 md:text-lg md:px-10"
                  >
                    {t('landing.heroCtaTrial')}
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link
                    href="#"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-on-brand-accent bg-brand-accent hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:py-4 md:text-lg md:px-10"
                  >
                    {t('landing.heroCtaDemo')}
                  </Link>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">{t('landing.heroNote')}</p>
            </div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md hero-image overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                alt={t('landing.heroImageAlt')}
                width={1000}
                height={667}
                className="w-full rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
