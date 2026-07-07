import { browsePatient, filterPatient, validatePatientInfo } from "../../module/patientInfo";

describe("MPI · UI Smoke", () => {
  const username = Cypress.env("username");
  const password = Cypress.env("password");

  beforeEach(() => {
    cy.login(username, password);
  });

  // it("loads the dashboard after login", () => {
  //   cy.url().should("not.include", "/login");
  //   cy.get("body").should("be.visible");
  // });

  it("filters and validates CMIS patient", () => {
    cy.readFile("../shared/lastCreatedClient.json").then((patient) => {
      cy.log("MPI patient data from CMIS >>>>>>>", JSON.stringify(patient));
      console.log("MPI patient data from CMIS >>>>>>>", patient);
      cy.visit("/");
      filterPatient(patient.firstName, patient.surname);
      validatePatientInfo(patient);
    });
  });
});
