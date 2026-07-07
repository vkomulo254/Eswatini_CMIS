export const navigateToReferral = () => {
  cy.get("p > .btn").contains("Capture Referral").click();
};

export const captureReferralType = () => {
  cy.get('[name="ReferralTypeViewModel.ReferralType"]').select(
    "Referral within",
  );
  cy.get(".col-md-offset-3 > button.btn").click();
};

export const captureReferralDetails = () => {
  cy.get('[name="ReferralFacility.FromServicePoint"]').select("In-Patient");
  cy.get('[name="ReferralFacility.ToServicePoint"]').select("Referral");
  cy.get('[name="ReferralFacility.ReferralReasonID"]').select("Lab testing");
  cy.get('[name="ReferralFacility.Notes"]').type("test notes");
  cy.get('[name="ReferralFacility.HomeVisit"]').select("Yes");
  cy.get('[name="ReferralFacility.PhoneContact"]').select("Yes");
  cy.get('[name="ReferralFacility.SendReminder"]').select("Yes");
  cy.get(".col-md-offset-3 > button.btn").click();
};
