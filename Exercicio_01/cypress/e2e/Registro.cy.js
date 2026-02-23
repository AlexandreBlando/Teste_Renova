describe('Registro', () => {
  it('Cadastro', () => {
    cy.start();

    cy.intercept('GET', 'https://automationexercise.com/login').as('login')

    cy.get('.shop-menu')
      .contains('Signup / Login')
      .click()

    cy.wait('@login')
    cy.url({ timeout: 40000 })
      .should('include', 'https://automationexercise.com/login')

    cy.formSignup();


  })

  it('Log In', () => {
  })

});

