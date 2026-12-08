describe('Listado de entrenamientos (API REST mock)', () => {
  beforeEach(() => {
    cy.visitarApp('/entrenamientos');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 8);
  });

  it('muestra cada entrenamiento con su título, duración y categoría', () => {
    cy.get('[data-testid="entrenamiento-card"]')
      .first()
      .within(() => {
        cy.contains('h3', 'Cardio para empezar');
        cy.contains('25 min');
        cy.contains('Cardio');
      });
  });

  it('filtra por categoría, busca por texto y filtra por nivel', () => {
    // Categoría → nueva consulta REST con ?categoria=Fuerza
    cy.get('select').eq(0).select('Fuerza');
    cy.url().should('include', 'categoria=Fuerza');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 3);
    cy.contains('3 entrenamientos encontrados');

    // Búsqueda por texto
    cy.get('input[type="search"]').type('piernas');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 1).and('contain', 'Piernas y glúteos');

    // Nivel que no coincide → estado vacío
    cy.get('select').eq(1).select('Principiante');
    cy.contains('No encontramos entrenamientos').should('be.visible');
  });
});
