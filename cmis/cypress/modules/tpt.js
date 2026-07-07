export const navigateToTPT = () => {
  cy.get("p.text-center > .btn").click();
  // cy.url().should("include", "/tpt");
  // cy.get('[data-testid="tpt-list"]').should("be.visible");
};

export const captureTPTDetails = () => {
  cy.get('[name="IsClientCoughing"]').select("Yes");
  cy.get("#rdoFever").click();
  cy.get("#NightSweats").click();
  cy.get("#ChestPain").click();
  cy.get("#WeightLoss").click();
  cy.get('[name="TBContact"]').select("No");
  cy.get('[name="IsEligibleForTPT"]').select("Yes");
  cy.get('[name="SputumCollected"]').select("Yes");
  cy.get('[name="Referred"]').select("Yes");

  // cy.get('[name="IndexCodeInvitee"]').type("44445");
};

