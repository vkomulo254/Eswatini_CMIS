import "./commands.js";
import "cypress-mochawesome-reporter/register";

Cypress.on("uncaught:exception", (err) => {
  if (err.message.includes("ResizeObserver loop")) {
    return false;
  }
  return true;
});
