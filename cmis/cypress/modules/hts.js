export const navigateToCaptureHts = () => {
  cy.get('[href="/HTSAssessment/Create"]').click();
};

export const captureHtsRecordsForRoutineTester = () => {
  cy.get('[name="Data.RoutineTester"]').select("Yes");
  cy.get("#Data_PrepOralDPV").check();
};

export const captureHtsRecordsForRiskAssessment = () => {
  cy.get('[name="Data.RoutineTester"]').select("No");
  cy.get("#Data_PrepOralDPV").check();
  cy.get('[name="Data.AssessmentHTSEligibilityId"]').select(
    "HIV risk assessment tool",
  );
  cy.get('[name="Data.AssessmentOutcomeId"]').select("Not at risk");
};

export const captureHtsRecordsForSelfTest = () => {
  cy.get('[name="Data.RoutineTester"]').select("No");
  cy.get("#Data_PrepOralDPV").check();
  cy.get('[name="Data.AssessmentHTSEligibilityId"]').select(
    "HIV self test kit",
  );
};

export const clickContinueButton = () => {
  cy.contains('a.btn.btn-primary.btn-lg', 'Continue').click();
}

export const captureHIVSelfTest = () => {
   cy.get('[name="Data.EntryPointId"]').select("Inpatient")
 cy.get('[name="Data.ScreenedUsingHIVST"]').select("Yes")
cy.get('[name="Data.HIVSTTypeId"]').select("Blood based")
cy.get('[name="Data.HIVSTResultId"]').select("Negative")
};
