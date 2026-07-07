import {
  captureAdmissionDetails,
  captureDischargeDetails,
  navigateToClientAdmission,
  navigateToDischarge,
  navigateToPatient,
  saveAndFinishAdmission,
  saveAndFinish,
  finishBtn,
} from "../../modules/patient.js";
import {
  assertVitalsSavedSuccess,
  captureVitalsDetails,
  clickFinishButton,
  navigateToVitals,
} from "../../modules/vitals.js";
import {
  captureHIVSelfTest,
  captureHtsRecordsForRiskAssessment,
  captureHtsRecordsForRoutineTester,
  captureHtsRecordsForSelfTest,
  clickContinueButton,
  navigateToCaptureHts,
} from "../../modules/hts.js";
import {
  createLabRequest,
  navigateToLaboratory,
} from "../../modules/laboratory.js";
import { completeExam, createMedicalEncounter, navigateToMedicalEncounter } from "../../modules/medical-encounter.js";
import {
  captureReferralDetails,
  captureReferralType,
  navigateToReferral,
} from "../../modules/referral.js";
import {
  capturePrescriptionDetails,
  createPrescription,
  navigateToPrescription,
  proceedToPrescription,
  savePrescription,
} from "../../modules/prescription.js";
import { captureTPTDetails, navigateToTPT } from "../../modules/tpt.js";
import { captureART, navigateToART } from "../../modules/art.js";
import {
  confirmClientRegistred,
  moveClientToCare,
  navigateToRegisterClient,
  registerClient,
  verifyCellPhone,
  proceedWithoutToken,
  selectFaclityPoint,
  generalSearchClient,
  advancedSearchClient,
  captureAndSaveClientData,
} from "../../modules/client.js";

describe("CMIS · UI Smoke — All Modules", () => {
  const username = Cypress.env("username");
  const password = Cypress.env("password");
  // Name displayed in search results for the pre-existing test client.
  const EXISTING_CLIENT_NAME = "PATIENT ABC";

  beforeEach(() => {
    cy.login(username, password, "ART");
    cy.visit("/Home/Console");
  });

  context("Register Client", () => {
    it("loads", () => {
      generalSearchClient("8888888888");
      navigateToRegisterClient();
      registerClient();
      confirmClientRegistred();
    });
  });

  context("Patient - Client Admission", () => {
    it("loads", () => {
      advancedSearchClient();
      captureAndSaveClientData();
      // searchClient("9999999999999");
      moveClientToCare("In-Patient");
      navigateToClientAdmission();
      captureAdmissionDetails();
      saveAndFinishAdmission();
    });
  });

  context("Patient - Discharge", () => {
    it("loads", () => {
      // searchClient("9999999999999");
      advancedSearchClient();
      moveClientToCare("In-Patient");
      navigateToDischarge();
      captureDischargeDetails();
      saveAndFinish();
    });
  });

  context("Vitals", () => {
    it("loads", () => {
      // searchClient("9999999999999");
      advancedSearchClient();
      moveClientToCare("Vitals");
      navigateToVitals();
      captureVitalsDetails();
      saveAndFinish();
      assertVitalsSavedSuccess();
      clickFinishButton();
    });

    context("Capture HTS Records for Routine Tester", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("HTS");
        navigateToCaptureHts();
        captureHtsRecordsForRoutineTester();
        saveAndFinish();
        clickContinueButton();
      });
    });

    context("Capture HTS Records For Risk Assessment", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("HTS");
        navigateToCaptureHts();
        captureHtsRecordsForRiskAssessment();
        saveAndFinish();
        clickContinueButton();
      });
    });

    context("Capture HTS Records For Self Test", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("HTS");
        navigateToCaptureHts();
        captureHtsRecordsForSelfTest();
        saveAndFinish();
        clickContinueButton();
        captureHIVSelfTest();
        saveAndFinish();
        finishBtn();
      });
    });

    context("Laboratory", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("Laboratory");
        navigateToLaboratory();
        createLabRequest();
      });
    });
    context("Referral", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("Referral");
        navigateToReferral();
        captureReferralType();
        captureReferralDetails();
      });
    });

    context("Prescription", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("Prescription");
        navigateToPrescription();
        createPrescription();
        proceedToPrescription();
        capturePrescriptionDetails();
        savePrescription();
      });
    });

    context("TPT", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("TPT");
        navigateToTPT();
        captureTPTDetails();
        saveAndFinish();
        clickFinishButton();
      });
    });

    context("ART", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("ART");
        navigateToART();
        captureART();
      });
    });

    context("Medical Encounter", () => {
      it("loads", () => {
        // searchClient("9999999999999");
        advancedSearchClient();
        moveClientToCare("Medical Encounter");
        navigateToMedicalEncounter();
        createMedicalEncounter();
        completeExam();
      });
    });
  });
});
