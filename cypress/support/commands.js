// Comandos personalizados reutilizables en las pruebas E2E.

// Abre una ruta de la app (usa HashRouter, por eso el "#")
Cypress.Commands.add('visitarApp', (ruta = '/') => {
  cy.visit(`/#${ruta}`);
});

// Abre el detalle de un entrenamiento y espera a que carguen sus ejercicios (GraphQL)
Cypress.Commands.add('abrirEntrenamiento', (id) => {
  cy.visitarApp(`/entrenamientos/${id}`);
  cy.get('[data-testid="ejercicio"]').should('have.length.greaterThan', 0);
});
