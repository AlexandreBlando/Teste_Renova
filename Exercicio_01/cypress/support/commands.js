import { faker } from '@faker-js/faker'

Cypress.Commands.add('start', () => {

    cy.viewport(1920, 1080)
    cy.visit('https://automationexercise.com/')

})

Cypress.Commands.add('formSignup', () => {

    const name = faker.person.firstName()
    const email = faker.internet.email()

    cy.get('[data-qa="signup-name"]')
        .type(name)

    cy.get('[data-qa="signup-email"]')
        .type(email)


    cy.intercept('POST', 'https://automationexercise.com/signup').as('signup')

    cy.get('[data-qa="signup-button"]')
        .click()

    cy.wait('@signup')



    cy.get('#uniform-id_gender1')
        .click();

    cy.get('#id_gender1')
        .check();

    cy.get('[data-qa="password"]')
        .click()
        .type('12345');


    cy.get('[data-qa="days"]')
        .select('25');

    cy.get('[data-qa="months"]')
        .select('9');



    cy.get('[data-qa="years"]')
        .select('1999');

    cy.get('[data-qa="first_name"]')
        .click();

    cy.get('[data-qa="first_name"]')
        .type('Alexandre');

    cy.get('[data-qa="last_name"]')
        .type('Santos');

    cy.get('[data-qa="company"]')
        .click();

    cy.get('[data-qa="company"]')
        .type('Tester');

    cy.get('[data-qa="address"]')
        .click();

    cy.get('[data-qa="address"]')
        .type('Rua Teste, Teste');

    cy.get('[data-qa="country"]')
        .select('New Zealand');

    cy.get('[data-qa="state"]')
        .click();

    cy.get('[data-qa="city"]')
        .click();

    cy.get('[data-qa="city"]')
        .type('Wellington');

    cy.get('[data-qa="state"]')
        .click();

    cy.get('[data-qa="state"]')
        .type('Wellington');

    cy.get('[data-qa="zipcode"]')
        .click();

    cy.get('[data-qa="zipcode"]')
        .type('1025');

    cy.get('[data-qa="mobile_number"]')
        .type('71981489637');


 

    cy.get('[data-qa="create-account"]')
        .click();

        cy.url({ timeout: 40000 })
      .should('include', '/account_created')


    cy.contains('Account Created!')
        .should('be.visible')

    cy.get('[data-qa="continue-button"]')
        .should('be.visible')
        .click()


})


