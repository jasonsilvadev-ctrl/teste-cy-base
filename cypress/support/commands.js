// ***********************************************
// Comandos customizados - Hub de Leitura
// ***********************************************

Cypress.Commands.add('login', (email, senha) => {
  cy.get('#email').clear().type(email)
  cy.get('#password').clear().type(senha)
  cy.get('#login-btn').click()
})

Cypress.Commands.add('loginErro', (email, senha) => {
  cy.get('#email').clear().type(email)
  cy.get('#password').clear().type(senha)
  cy.get('#login-btn').click()
})

Cypress.Commands.add('loginApp', (email, senha) => {
  cy.request({
    method: 'POST',
    url: 'api/login',
    body: {
      email,
      password: senha
    }
  }).then((response) => {
    expect(response.status).to.equal(200)

    window.localStorage.setItem('authToken', response.body.token)
    window.localStorage.setItem('isAdmin', response.body.isAdmin ?? false)
    window.localStorage.setItem('userId', response.body.id ?? 1)
    window.localStorage.setItem('userName', response.body.name)

    cy.visit('dashboard.html')
  })
})

Cypress.Commands.add('loginToken', (token) => {
  window.localStorage.setItem('authToken', token)
  cy.visit('dashboard.html')
})
