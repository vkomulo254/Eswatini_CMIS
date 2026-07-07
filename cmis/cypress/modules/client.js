import { faker } from "@faker-js/faker";

// Holds the name used during the current registration so it can be reused
// across tests in the same run (e.g. in navigateToClientToCare).
let _lastRegisteredClient = { firstName: "", lastName: "" };

export const generalSearchClient = (clientIdentificationNo) => {
  cy.get(":nth-child(1) > .blocklink").click();
  cy.get('[name="Universal"]').type(clientIdentificationNo);
  cy.get('.search-panel > [name="Command"]').click();
};

export const navigateToRegisterClient = () => {
  cy.get(".text-center > .btn").click();
};
// Personal Details
export const fillPersonalDetails = () => {
  const firstName = faker.person.firstName("male");
  const lastName = faker.person.lastName();

  _lastRegisteredClient = { firstName, lastName };
  cy.wrap(_lastRegisteredClient).as("registeredClient");
  cy.log("_lastRegisteredClient in registration>>>>>>>.", _lastRegisteredClient);

  cy.get("#optCode9").click();
  cy.get('[name="Data.FirstName"]').type(firstName);
  cy.get('[name="Data.LastName"]').type(lastName);
  cy.get("#txtDOB")
    .clear()
    .invoke("val", "01/01/1990")
    .trigger("input")
    .trigger("change");
  cy.get("body").click(0, 0);
  cy.get('[name="Data.Sex"]').select("Male");
  cy.get('[name="Data.ClientEthnicityID"]').select("Black");
  cy.get('[name="Data.MaritalStatus"]').select("Single");
  cy.get('[name="Data.EducationLevelId"]').select("2297");
  // value 2297="Tertiary (College/University)"
  cy.get('[name="Data.Nationality"]').select("1");
  // value 1="Kingdom of Eswatini"
};

// Address & Contact Details
export const fillAddressAndContactDetails = () => {
  cy.get('[name="Data.ResidentialAddress"]').type("Plot 123, Lobamba");
  cy.get('[name="InkhundlaID"]').select("3");
  // value 3="LOBAMBA"
  cy.get('[name="ChiefdomID"]').select("7");
  // value 7="Lobamba "
  cy.get('[name="CurrentResidentialAddress"]').type("Ezulwini, Mbabane");
  cy.get('[name="Data.CellphoneCountryCode"]').type("+268");
  cy.get('[name="Data.Cellphone"]').type("76123456");
};

// Screening Questions
export const answerQuestions = () => {
  cy.get('[name="Questions[0].Answer"]').type("Hhohho");
  cy.get('[name="Questions[1].Answer"]').type("Mbabane");
  cy.get('[name="Questions[2].Answer"]').type("Mary");
  cy.get('[name="Questions[3].Answer"]').type("Dlamini");
};

// Save Record
export const saveClient = () => {
  cy.get("#btnSave").click();
};

export const confirmClientRegistred = () => {
  cy.get("#ConfirmBtn").click();
};

export const advancedSearchClient = () => {
  cy.log("_lastRegisteredClient>>>>>>>.",_lastRegisteredClient)
  const { firstName, lastName } = _lastRegisteredClient;
 cy.get(":nth-child(1) > .blocklink").click();
 cy.get('#tab4 > a').click();
 cy.get('[name="FirstName"]').type(firstName)
 cy.get('[name="LastName"]').type(lastName)
cy.get('[name="Sex"]').select("Male")
cy.get('[style="margin-top:10px;"] > :nth-child(3) > [name="Command"]').click()
};

export const captureAndSaveClientData = () => {
  const { firstName, lastName } = _lastRegisteredClient;
  const fullName = `${lastName.toUpperCase()} ${firstName.toUpperCase()}`;

  cy.contains("td", fullName)
    .parents("tr")
    .find("td")
    .eq(1)
    .invoke("text")
    .then((patientId) => {
      const clientData = {
        patientId: patientId.trim(),
        firstName: firstName.toUpperCase(),
        surname: lastName.toUpperCase(),
        dob: "1990-01-01",
        sex: "male",
        chiefdom: "Lobamba",
      };
      cy.log("captureAndSaveClientData >>>>>>>", JSON.stringify(clientData));
      console.log("captureAndSaveClientData >>>>>>>", clientData);
      cy.writeFile("../shared/lastCreatedClient.json", clientData);
    });
};

// Finds the registered client row and clicks "Move to Care".
// Pass an explicit clientName to override (useful for pre-existing test clients).
export const navigateToClientToCare = (clientName) => {
  if (clientName) {
    cy.log("Did not enter Here")
    cy.contains("td", clientName)
      .parents("tr")
      .within(() => {
        cy.contains("a", "Move to Care").click();
      });
  } else {
    cy.log("Entered Here Checking>>>>>>>")
    cy.log("_lastRegisteredClient>>>>>>>.",_lastRegisteredClient)
    const { firstName, lastName } = _lastRegisteredClient;
    const fullName = `${lastName.toUpperCase()} ${firstName.toUpperCase()}`;
    cy.contains("td", fullName)
      .parents("tr")
      .within(() => {
        cy.contains("a", "Move to Care").click();
      });
  }
};
export const verifyCellPhone = ()=>{
  cy.get('[accesskey="w"]').click();
}

export const selectFacilityPoint = (facilityService) => {
  cy.get('[name="FacilityServicePoint"]').select(facilityService);
}

export const proceedWithoutToken = () => {
  cy.get('[style="zoom: .9; padding: 1em; text-align: right; "] > button.btn').click();
  // The "Proceed" modal only appears the first time — skip if absent.
  cy.get('body').then(($body) => {
    if ($body.find('input[value="Proceed"]').length > 0) {
      cy.get('input[value="Proceed"]').click();
    }
  });
}

// Complete Registration
export const registerClient = () => {
  fillPersonalDetails();
  fillAddressAndContactDetails();
  answerQuestions();
  saveClient();
};

export const moveClientToCare = (facilityService, clientName) => {
 navigateToClientToCare(clientName);
 verifyCellPhone();
 selectFacilityPoint(facilityService);
 proceedWithoutToken();
};