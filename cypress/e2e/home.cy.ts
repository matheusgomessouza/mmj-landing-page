describe('Landing Page', () => {
  beforeEach(() => {
    cy.visit('/')
    // Aguarda a hidratação dos providers antes de interagir com os controles.
    cy.wait(500)
  })

  it('loads successfully in PT-BR', () => {
    cy.get('html').should('have.attr', 'lang', 'pt-BR')
    cy.contains('My Money Journey')
    cy.get('h1').contains('Assuma o controle da')
    cy.get('h1').contains('sua jornada financeira')
  })

  it('displays key sections', () => {
    cy.contains('Liberdade financeira')
    cy.contains('Funcionalidades')
    cy.contains('Privacidade primeiro')
    cy.contains('Confiado por milhares de pessoas')
    cy.contains('Depoimentos')
  })

  it('checks translated CTA presence', () => {
    cy.contains('Começar teste grátis').should('be.visible')
    cy.contains('Ver demonstração').should('be.visible')
    cy.contains('Começar agora').should('be.visible')
  })

  it('keeps legal footer labels unchanged when switching to EN', () => {
    cy.get('#landing-language-select').select('en')
    cy.get('h1').contains('Take Control of')
    cy.contains('Privacy Policy')
    cy.contains('Terms of Use')
    cy.contains('Refund Policy')
  })

  it('toggles dark mode and persists the choice', () => {
    cy.get('html').should('not.have.class', 'dark')
    cy.get('button[aria-label="Mudar para o tema escuro"]').click()
    cy.get('html').should('have.class', 'dark')
    cy.reload()
    cy.get('html').should('have.class', 'dark')
  })
})
