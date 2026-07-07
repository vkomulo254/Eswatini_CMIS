describe("CMIS · API Smoke — Authentication", () => {
  const username = Cypress.env("username");
  const password = Cypress.env("password");

  it("logs in with valid credentials and receives a token", () => {
    cy.apiLogin(username, password).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("token");
    });
  });

  it("rejects invalid credentials with 401", () => {
    cy.apiLogin("invalid", "wrong").then((response) => {
      expect(response.status).to.eq(401);
    });
  });

  it("rejects empty credentials with 400 or 401", () => {
    cy.apiLogin("", "").then((response) => {
      expect(response.status).to.be.oneOf([400, 401]);
    });
  });
});
