Cypress.Commands.add("login", (username, password) => {
  cy.visit("/");
  cy.get('.css-1ygxeo0 > .MuiButtonBase-root').click();
  cy.origin(
    "https://keycloak.eswatinihie.com",
    { args: { username, password } },
    ({ username, password }) => {
      cy.get('input[name="username"]').type(username);
      cy.get('input[name="password"]').type(password);
      cy.get('input[type="submit"]').click();
    }
  );
  cy.url().should("not.include", "/login");
});

Cypress.Commands.add("logout", () => {
  cy.get('[data-testid="logout-btn"]').click();
});
