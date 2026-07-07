export const navigateToMedicalEncounter = () => {
  cy.get('[href="/MedicalEncounter/ChiefComplaint"]').click();
  // cy.url().should("include", "/medical-encounter");
  // cy.get('[data-testid="encounter-list"]').should("be.visible");
};

export const createMedicalEncounter = (data = {}) => {
  cy.get('[name="Data.Complaint"]').type("Headache");

  cy.get('[name="Data.HistoryOfChiefComplaint"]').type(
    "3 days duration, worsening at night",
  );

  cy.get('[name="Data.OtherSystemsReview"]').type(
    "No respiratory or GI symptoms",
  );
  cy.get('[name="Data.Diabetes"]').select("No");
  cy.get('[name="Data.Hypertension"]').select("No");
  cy.get('[name="Data.Epilepsy"]').select("No");
  cy.get('[name="Data.Allergies"]').select("No");
  cy.get(".col-md-offset-4 > button.btn").click();
};

export const completeExam=()=> {
  const findings="No abnormal findings observed"
  const treatment="No treatment required at this stage"
  cy.get('[name="Data.MEExaminationListID"]').select("General")

  cy.get('[name="Data.Findings"]').clear().type(findings)
  cy.get('[name="Data.TreatmentInterventions"]').clear().type(treatment)

  cy.get('#btnFinish').click()
}