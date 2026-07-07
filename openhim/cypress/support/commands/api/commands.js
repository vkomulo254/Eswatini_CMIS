Cypress.Commands.add("apiLogin", (username, password) => {
  return cy.request({
    method: "POST",
    url: `${Cypress.env("apiBaseUrl")}/authenticate`,
    body: { username, password },
    failOnStatusCode: false,
  });
});

Cypress.Commands.add("apiRequest", (method, endpoint, options = {}) => {
  return cy.request({
    method,
    url: `${Cypress.env("apiBaseUrl")}${endpoint}`,
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("apiRequestWithAuth", (method, endpoint, token, options = {}) => {
  return cy.request({
    method,
    url: `${Cypress.env("apiBaseUrl")}${endpoint}`,
    headers: { Authorization: `Basic ${token}` },
    failOnStatusCode: false,
    ...options,
  });
});
