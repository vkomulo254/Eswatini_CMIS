import { defineConfig } from "cypress";
import dotenv from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "../.env") });

export default defineConfig({
  defaultCommandTimeout: 10000,
  responseTimeout: 30000,
  requestTimeout: 30000,
  video: true,
  screenshotOnRunFailure: true,
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "HAPI FHIR UI Test Report",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    reportDir: "cypress/reports/ui",
    overwrite: false,
    html: true,
    json: true,
  },
  env: {
    uiBaseUrl: process.env.HAPI_FHIR_UI_BASE_URL,
    username:  process.env.HAPI_FHIR_USERNAME,
    password:  process.env.HAPI_FHIR_PASSWORD,
  },
  e2e: {
    baseUrl: process.env.HAPI_FHIR_UI_BASE_URL,
    async setupNodeEvents(on, config) {
      const { default: reporter } = await import("cypress-mochawesome-reporter/plugin");
      reporter(on);
      return config;
    },
    specPattern: "cypress/e2e/ui/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
  },
});
