import "./commands.js";
import "cypress-mochawesome-reporter/register";

Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("ResizeObserver loop") ||
    err.message.includes(".modal is not a function")
  ) {
    return false;
  }
  return true;
});
