export const navigateToART = () => {
  cy.contains(".btn", "Capture HTS record").click();
};

export const captureART = () => {
  const today = new Date();

  const date = today.toLocaleDateString("en-GB");

  const retestDate = new Date();
  retestDate.setDate(today.getDate() + 5);
  const retestDateFormatted = retestDate.toLocaleDateString("en-GB");

  cy.get('[name="HTS.EntryPointID"]').select("VCT stand alone");

  cy.get(".col-md-5 .select2-selection").click();
  cy.contains(".select2-results__option", "Sero-different partner").click();

  cy.get('[name="HTS.PartnersHIVStatus"]').select("Negative");
  cy.get('[name="HTS.ConsentForTesting"]').select("Yes");
  cy.get('[name="HTS.HTSTestOptionID"]').select("Couple");
  cy.get('[name="HTS.TestModality"]').select("Confirmation of HIVST result");

  // cy.get('[name="HTS.BiolineHIVSyphilisDuoDate"]').clear().type(date);
  cy.get('[name="HTS.Determined"]').select("Reactive");
  // cy.get('[name="HTS.DeterminedDate"]').clear().type(date);
  cy.get('[name="HTS.UniGold"]').select("Non-reactive");
  // cy.get('[name="HTS.UniGoldDate"]').clear().type(date);
  cy.get('[name="HTS.DNAPCRSampleCollected"]').select("Yes");
  // cy.get('[name="HTS.DNAPCRCollectionDate"]').clear().type(date);

  cy.get('[name="HTS.CoupleTestingResultId"]').select("Concordant Negative");
  // cy.get('[name="HTS.RecencyDone"]').select("No");

  cy.get('[name="HTS.ResultReceived"]').select("Yes");
  cy.get('[name="HTS.ReTestDate"]')
    .invoke("val", retestDateFormatted)
    .trigger("input")
    .trigger("change");
  cy.contains("#btnSave", "Save").click();
};
