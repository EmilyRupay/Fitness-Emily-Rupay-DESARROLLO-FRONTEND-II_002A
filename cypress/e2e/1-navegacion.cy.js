describe('Navegación general del sitio', () => {
  it('desde el inicio el usuario llega al listado y a su plan usando el menú', () => {
    cy.visitarApp('/');
    cy.contains('h1', 'Planifica y sigue tus entrenamientos').should('be.visible');
    cy.contains('Cómo funciona').should('be.visible');

    cy.contains('a', 'Ver entrenamientos').click();
    cy.url().should('include', '#/entrenamientos');
    cy.contains('h1', 'Entrenamientos disponibles').should('be.visible');

    cy.get('nav[aria-label="Principal"]').contains('Mi plan').click();
    cy.contains('h1', 'Mi plan de entrenamiento').should('be.visible');
    cy.contains('Tu plan está vacío').should('be.visible');
  });

  it('una ruta inexistente muestra la página 404 y permite volver al inicio', () => {
    cy.visitarApp('/esta-ruta-no-existe');
    cy.contains('Página no encontrada').should('be.visible');
    cy.contains('a', 'Volver al inicio').click();
    cy.contains('h1', 'Planifica y sigue tus entrenamientos').should('be.visible');
  });
});
