export const navigateToPrescription = () => {
  cy.get('#btnPrescribe').contains("Prescribe").click();
};

export const createPrescription = (data = {}) => {
 cy.get('.select2-selection__rendered').click();

cy.get('.select2-search__field')
  .type('Acetaminophen 500mg{enter}')
  .type('Amoxycillin Capsules 500mg{enter}')
  .type('Cetirizine 10 mg Tablet{enter}');
};

export const proceedToPrescription = () => {
  cy.on('uncaught:exception', (err) => {
    if (err.message.includes('Unexpected end of input')) {
      return false
    }
  })
  cy.get('input.btn').contains("Proceed").click();
}

export const capturePrescriptionDetails = () => {
  // Acetaminophen 500mg
cy.get('[name="Medications[0].Quantity"]').type('20')
cy.get('[name="Medications[0].DrugIntervalID"]').select('Three times a day')
cy.get('[name="Medications[0].Duration"]').type('5')
cy.get('[name="Medications[0].DrugDirectionID"]').select('After meals')

cy.get('[name="Medications[1].Quantity"]').type('21')
cy.get('[name="Medications[1].DrugIntervalID"]').select('Three times a day')
cy.get('[name="Medications[1].Duration"]').type('7')
cy.get('[name="Medications[1].DrugDirectionID"]').select('After meals')

// Cetirizine 10 mg Tablet
cy.get('[name="Medications[2].Quantity"]').type('14')
cy.get('[name="Medications[2].DrugIntervalID"]').select('Once a day')
cy.get('[name="Medications[2].Duration"]').type('14')
cy.get('[name="Medications[2].DrugDirectionID"]').select('At bedtime')

cy.get('[name="PrescriptionHeader.Notes"]')
  .type('Patient advised to complete the prescribed course of medication.')

cy.get('[name="PrescriptionHeader.PrescriberNotes"]')
  .type('Automated Cypress test prescription.')
};

export const savePrescription = () => {
  cy.contains('#btnSave', 'Save').click()
}