import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import Features from '@/components/Features'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { I18nProvider, I18N_STORAGE_KEYS } from '@/i18n'
import { resetPreferencesSnapshot } from '@/i18n/context'
import { ThemeProvider, THEME_STORAGE_KEY } from '@/theme'
import { resetThemeSnapshot } from '@/theme/context'

function renderLandingChrome() {
  return render(
    <I18nProvider>
      <ThemeProvider>
        <Header />
        <Footer />
      </ThemeProvider>
    </I18nProvider>,
  )
}

describe('landing preferences', () => {
  beforeEach(() => {
    window.localStorage.clear()
    resetPreferencesSnapshot()
    resetThemeSnapshot()
    document.documentElement.classList.remove('dark')
    document.documentElement.lang = ''
  })

  it('switches chrome copy to EN and preserves legal footer labels verbatim', () => {
    renderLandingChrome()

    fireEvent.change(
      screen.getByRole('combobox', { name: 'Selecionar idioma' }),
      { target: { value: 'en' } },
    )

    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByRole('link', { name: 'Get Started' })).toBeInTheDocument()
    for (const label of ['Privacy Policy', 'Terms of Use', 'Refund Policy']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      'https://mmjourney.vercel.app/privacy',
    )
  })

  it('persists currency independently from language', () => {
    renderLandingChrome()

    fireEvent.change(
      screen.getByRole('combobox', { name: 'Selecionar moeda' }),
      { target: { value: 'USD' } },
    )

    expect(window.localStorage.getItem(I18N_STORAGE_KEYS.currency)).toBe('USD')
    expect(
      screen.getByRole('combobox', { name: 'Selecionar idioma' }),
    ).toHaveValue('pt-BR')
    expect(
      screen.getByRole('combobox', { name: 'Selecionar moeda' }),
    ).toHaveValue('USD')
  })

  it('replaces unproven security claims with factual consent copy', () => {
    const { container } = render(
      <I18nProvider>
        <ThemeProvider>
          <Features />
        </ThemeProvider>
      </I18nProvider>,
    )
    const copy = container.textContent ?? ''

    expect(copy).not.toMatch(
      /bank-level|256-bit|military-grade|criptografia|encryption/i,
    )
    expect(screen.getByText('Privacidade primeiro')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Resumos financeiros só são enviados para análise com seu consentimento explícito.',
      ),
    ).toBeInTheDocument()
  })

  it('persists a manual dark mode choice', () => {
    renderLandingChrome()

    fireEvent.click(
      screen.getByRole('button', { name: 'Mudar para o tema escuro' }),
    )

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(
      screen.getByRole('button', { name: 'Mudar para o tema claro' }),
    ).toHaveAttribute('aria-pressed', 'true')
  })
})
