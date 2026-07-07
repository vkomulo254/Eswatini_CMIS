Cypress.Commands.add("login", (username, password) => {
  cy.visit("/");
  // cy.get('input[name="username"]').type(username);
  // cy.get('input[name="password"]').type(password);
  // cy.get('button[type="submit"]').click();
  // cy.url().should("not.include", "/login");
});

Cypress.Commands.add("logout", () => {
  cy.get('[data-testid="logout-btn"]').click();
});
