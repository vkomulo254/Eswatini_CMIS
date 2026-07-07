export const facilitySelectors = {
  facilityDropdown: "#LoginFacilityID",
  servicePointDropdown: "select#ServicePoint[name='ServicePoint']",
  departmentDropdown: "select#departmentID[name='DepartmentId']",
  usernameInput: "input#Username[name='Username']",
  passwordInput: "input#Password[name='Password']",
  submitButton: "button[type='submit']",
};

Cypress.Commands.add("login", (username, password, servicePoint) => {
  cy.session(
    [username, password, servicePoint],
    () => {
      cy.visit("/");
      cy.get(".modal-footer > .btn").click();
      cy.get(facilitySelectors.facilityDropdown).select("Bulandzeni Clinic");
      cy.get(facilitySelectors.servicePointDropdown).select(servicePoint);
      cy.get(facilitySelectors.usernameInput).type(username);
      cy.get(facilitySelectors.passwordInput).type(password);
      cy.get(facilitySelectors.submitButton).contains("Login").click();
    },
    {
      cacheAcrossSpecs: true,
      validate() {
        // Cypress will re-run the login block if this fails
        cy.visit("/Home/Console");
        cy.url().should("include", "/Home/Console"); // confirms session is still alive
      },
    },
  );
});

Cypress.Commands.add("logout", () => {
  cy.get('[data-testid="logout-btn"]').click();
});
