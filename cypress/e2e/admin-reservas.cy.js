describe('Funcionalidade: Administrar Reservas de livros', () => {

  beforeEach(() => {
    cy.setCookie('jwt_education_shown', 'true')
    cy.loginApp(Cypress.env('USER_EMAIL'), Cypress.env('USER_SENHA'))
  })

  it('Deve exibir as reservas via intercept', () => {
    cy.fixture('reservas').then((dadosReserva) => {
      cy.intercept('GET', 'api/reservations', {
        statusCode: 200,
        body: dadosReserva
      }).as('listarReservas')

      cy.visit('dashboard.html')
      cy.wait('@listarReservas')
      cy.contains('Novo livro fixture').should('be.visible')
    })
  })

})
