import Link from 'next/link'
import { useState } from 'react'

import { useI18n } from '@/i18n'

import { LanguageCurrencySelectors, ThemeToggle } from './PreferencesControls'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { t } = useI18n()

  const navItems = [
    { key: 'nav.features' as const, href: '#' },
    { key: 'nav.pricing' as const, href: '#' },
    { key: 'nav.resources' as const, href: '#' },
    { key: 'nav.about' as const, href: '#' },
  ]

  return (
    <header className="bg-surface shadow-sm w-full">
      <div className="border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end items-center gap-2 py-1.5">
          <LanguageCurrencySelectors />
          <ThemeToggle />
        </div>
      </div>
      <nav>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex-shrink-0 flex items-center">
                <i
                  className="fas fa-wallet text-brand-deep dark:text-brand-accent text-2xl mr-2"
                  aria-hidden="true"
                />
                <span className="text-xl font-bold text-brand-deep dark:text-brand-accent">
                  {t('common.appName')}
                </span>
              </Link>
            </div>
            {/* Desktop menu */}
            <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="text-primary hover:text-brand-deep px-3 py-2 text-sm font-medium"
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>
            <div className="flex items-center">
              <a
                href="https://mmjourney.vercel.app/"
                className="text-primary hover:text-brand-deep px-3 py-2 text-sm font-medium hidden md:block"
              >
                {t('nav.login')}
              </a>
              <a
                href="https://mmjourney.vercel.app/signup"
                className="ml-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white gradient-bg hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {t('nav.getStarted')}
              </a>
              {/* Mobile menu button */}
              <button
                type="button"
                className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-muted hover:text-primary hover:bg-brand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                aria-label={
                  isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')
                }
                aria-expanded={isMobileMenuOpen}
              >
                <i
                  className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-surface shadow-lg">
            <div className="pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-primary hover:text-brand-deep hover:bg-brand-soft"
                >
                  {t(item.key)}
                </Link>
              ))}
              <a
                href="https://mmjourney.vercel.app/"
                className="block px-3 py-2 text-base font-medium text-primary hover:text-brand-deep hover:bg-brand-soft"
              >
                {t('nav.login')}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
