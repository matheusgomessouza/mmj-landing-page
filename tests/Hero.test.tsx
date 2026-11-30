import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import Hero from '@/components/Hero'
import { I18nProvider } from '@/i18n'
import { resetPreferencesSnapshot } from '@/i18n/context'
import { ThemeProvider } from '@/theme'
import { resetThemeSnapshot } from '@/theme/context'

function renderHero() {
  return render(
    <I18nProvider>
      <ThemeProvider>
        <Hero />
      </ThemeProvider>
    </I18nProvider>,
  )
}

describe('Hero Component', () => {
  beforeEach(() => {
    window.localStorage.clear()
    resetPreferencesSnapshot()
    resetThemeSnapshot()
    document.documentElement.lang = ''
  })

  it('renders the PT-BR heading by default', () => {
    renderHero()
    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toHaveTextContent(/Assuma o controle da/i)
    expect(heading).toHaveTextContent(/sua jornada financeira/i)
    expect(document.documentElement.lang).toBe('pt-BR')
  })

  it('renders translated call to action buttons', () => {
    renderHero()

    expect(screen.getByText('Começar teste grátis')).toBeInTheDocument()
    expect(screen.getByText('Ver demonstração')).toBeInTheDocument()
    expect(screen.getByText(/Sem cartão de crédito/)).toBeInTheDocument()
  })
})
