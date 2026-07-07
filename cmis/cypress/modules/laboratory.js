export const navigateToLaboratory = () => {
  cy.get('p > .btn').click();
};

export const createLabRequest = (data = {}) => {
cy.get('[name="RequestDate"]');
cy.get('[name="Requestor"]');
cy.get('[name="LabPriorityID"]').select("Routine");
cy.get('[name="LabSpecimenID"]').select("Blood");
cy.get('[name="SpecimenCollectedDate"]');
cy.get('[label="Flow Cytometry"]').click();
cy.get('#multiselect_rightSelected').click();
cy.get('[name="LabTestReasonID"]').select("Routine Monitoring");
cy.get('[name="Notes"]').type("test notes");
cy.get('#btnSave').click();
};

