describe('Detalle de un entrenamiento (REST + GraphQL mock)', () => {
  it('el usuario abre un entrenamiento y ve ejercicios, repeticiones y calorías', () => {
    cy.visitarApp('/entrenamientos');
    cy.contains('[data-testid="entrenamiento-card"]', 'HIIT Tabata').contains('Ver detalle').click();

    cy.url().should('include', '/entrenamientos/hiit-tabata');
    cy.contains('h1', 'HIIT Tabata').should('be.visible');
    cy.contains('Camila Rojas');

    cy.get('[data-testid="ejercicio"]').should('have.length', 3);
    cy.get('[data-testid="ejercicio"]')
      .first()
      .within(() => {
        cy.contains('Burpees');
        cy.contains('Series').next().should('have.text', '8');
        cy.contains('Repeticiones').next().should('have.text', '20 s');
        cy.contains('80 kcal');
      });
    cy.get('[data-testid="calorias-totales"]').should('have.text', '225 kcal');
  });

  it('muestra un mensaje de error si el entrenamiento no existe', () => {
    cy.visitarApp('/entrenamientos/no-existe');
    cy.get('[role="alert"]').should('contain', 'No existe el entrenamiento "no-existe"');
    cy.contains('a', 'Volver a entrenamientos').click();
    cy.contains('h1', 'Entrenamientos disponibles');
  });
});
