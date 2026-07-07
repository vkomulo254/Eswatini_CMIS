describe("HAPI FHIR · UI Regression", () => {
  const username = Cypress.env("username");
  const password = Cypress.env("password");

  beforeEach(() => {
    cy.login(username, password);
  });

  it("loads the dashboard after login", () => {
    cy.url().should("not.include", "/login");
    cy.get("body").should("be.visible");
  });
});
