// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
import { RegistrationPage } from "../e2e/pages/RegistrationPage";

const registration = new RegistrationPage();

// Cypress.Commands.add('register', (name, number, pickup_date, payment_method) => {
//   cy.get(registration.name_field_identifier).type(name);
//   cy.get(registration.).type(number);
//   cy.get('input[name=password]').type(pickup_date);
//   cy.get('input[name=password]').type(payment_method);
//   cy.get('button[type=submit]').click();
// });