export const navigateToClientAdmission = () => {
  cy.get("p > .btn").click();
};

export const captureAdmissionDetails = () => {
  const today = new Date();

  const procedureDate = new Date();
  procedureDate.setDate(today.getDate() + 5);
  const estimatedLOSDate = new Date();
  estimatedLOSDate.setDate(today.getDate() + 10);

  const admissionDate = today.toLocaleDateString("en-GB");
  const procedureDateFormatted = procedureDate.toLocaleDateString("en-GB");
  const estimatedLOSDateFormatted =
    estimatedLOSDate.toLocaleDateString("en-GB");

  cy.get('[name="Data.AdmissionDate"]')
    .invoke("val", admissionDate)
    .trigger("input")
    .trigger("change");
  cy.get('[name="Data.AdmissionType"]').select("Normal hours - Non Emergency");
  cy.get('[name="Data.ProcedureDate"]')
    .invoke("val", procedureDateFormatted)
    .trigger("input")
    .trigger("change");
  cy.get('[name="Data.EstimatedLOS"]')
    .clear()
    .invoke("val", estimatedLOSDateFormatted)
    .trigger("input")
    .trigger("change");
  cy.get(":nth-child(2) > .panel-body").click(0, 0);
  cy.get('[name="Data.ProcedureDescription"]')
    .clear()
    .type("Patient admitted for routine observation.");
};

export const saveAndFinish = () => {
  cy.get(".col-md-offset-3 > button.btn").click();
}

export const finishBtn = () => {
  cy.get("p > .btn").click();
}

export const saveAndFinishAdmission = () => {
  saveAndFinish();
  finishBtn();
};

export const navigateToDischarge = () => {
  cy.get("p > .btn").click();
};

export const captureDischargeDetails = () => {
  const today = new Date();
  const dischargeDate = today.toLocaleDateString("en-GB");

  cy.get(':nth-child(1) > .col-md-7 > [name="DischargeDate"]')
    .invoke("val", dischargeDate)
    .trigger("input")
    .trigger("change");
  cy.get('[name="DischargeStatus"]').select("Discharged");
  // cy.get('.col-md-offset-3 > button.btn').click();
};
