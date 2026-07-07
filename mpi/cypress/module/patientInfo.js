export const filterPatient = (firstName, surname) => {
  cy.contains('Browse').click()
  cy.get(".MuiAccordionSummary-content").click();
  cy.get(".MuiTableBody-root > :nth-child(2) > :nth-child(2)").type(firstName);
  cy.get(".MuiTableBody-root > :nth-child(2) > :nth-child(4)").type(surname);
  cy.get(".css-bco1gb > .MuiPaper-root > .MuiBox-root > :nth-child(2)").click();
};

export const validatePatientInfo = (expectedPatient) => {
  cy.get('.MuiDataGrid-row > [data-field="sourceId"]').contains(
    "Facility-ID: urn:health:cmis",
  );
   cy.get('.MuiDataGrid-row > [data-field="sourceId"]').contains(
    `Patient-ID: ${expectedPatient.patientId}`,
  );
  cy.get('.MuiDataGrid-row > [data-field="pin"]').contains("999999999");
  cy.get('.MuiDataGrid-row > [data-field="firstName"]').contains(
    expectedPatient.firstName,
  );
  cy.get('.MuiDataGrid-row > [data-field="surname"]').contains(
    expectedPatient.surname,
  );
  cy.get('.MuiDataGrid-row > [data-field="sex"]').contains(expectedPatient.sex);
  cy.get('.MuiDataGrid-row > [data-field="dob"]').contains(expectedPatient.dob);
  cy.get('.MuiDataGrid-row > [data-field="chiefdom"]').contains(
    expectedPatient.chiefdom,
  );
};
