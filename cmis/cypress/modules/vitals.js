import { vitalsData } from "../data/vitalsData";

export const navigateToVitals = () => {
  cy.get("p > .btn").click();
  // cy.url().should("include", "/vitals");
  // cy.get('[data-testid="vitals-list"]').should("be.visible");
};

export const captureVitalsDetails = (data = {}) => {
  const vitals = {
    ...vitalsData,
    ...data,
  };

  const now = new Date();
  const time =
    String(now.getHours()).padStart(2, "0") +
    ":" +
    String(now.getMinutes()).padStart(2, "0");

  // cy.get('[name="Data.CaptureDate"]').type(time);
  cy.get('[name="Data.FunctionalStatus"]').select(vitals.FunctionalStatus);
  cy.get('[name="Data.Weight"]').type(vitals.weight);
  cy.get('[name="Data.Height"]').type(vitals.height);
  cy.get('[name="Data.Temperature"]').type(vitals.temperature);
  cy.get('[name="Data.MUAC"]').type(vitals.MUAC);
  cy.get('[name="Data.WaistCircumference"]').type(vitals.WaistCircumference);
  cy.get('[name="Data.BPSystolic"]').type(vitals.BPSystolic);
  cy.get('[name="Data.BPDiastolic"]').type(vitals.BPDiastolic);
  cy.get('[name="Data.RespiratoryRate"]').type(vitals.RespiratoryRate);
  cy.get('[name="Data.Pulse"]').type(vitals.Pulse);
  cy.get('[name="Data.OxygenSaturation"]').type(vitals.OxygenSaturation);
  cy.get('[name="Data.PainScoreId"]').select(vitals.PainScoreId);
  cy.get('[name="Data.PresenceOfOedema"]').select(vitals.PresenceOfOedema);
};

export const assertVitalsSavedSuccess = () => {
  cy.get('.emphasize')
    .should('be.visible')
    // .and('contain.text', 'Info Record saved successfully.');
};

export const clickFinishButton = () => {
cy.contains('.btn', 'Finish')
  .should('be.visible')
  .click();
};
