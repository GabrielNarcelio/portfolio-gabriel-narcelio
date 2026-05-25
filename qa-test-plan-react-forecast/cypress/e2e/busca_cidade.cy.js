describe('React Forecast — Busca de Cidade', () => {
  beforeEach(() => {
    cy.visit('https://react-tempozenjs.netlify.app/')
  })

  it('deve exibir temperatura ao buscar cidade válida', () => {
    cy.get('[data-testid="search-input"]').type('São Paulo')
    cy.get('[data-testid="search-button"]').click()
    cy.get('[data-testid="temperature"]').should('be.visible')
    cy.get('[data-testid="city-name"]').should('contain', 'São Paulo')
  })

  it('deve exibir mensagem de erro para cidade inválida', () => {
    cy.get('[data-testid="search-input"]').type('xyzabc123')
    cy.get('[data-testid="search-button"]').click()
    cy.get('[data-testid="error-message"]').should('be.visible')
  })

  it('deve ser responsivo em mobile', () => {
    cy.viewport(375, 667)
    cy.get('[data-testid="search-input"]').should('be.visible')
    cy.get('[data-testid="search-button"]').should('be.visible')
  })
})
