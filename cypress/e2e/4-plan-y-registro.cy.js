describe('Plan de entrenamiento y registro de sesiones', () => {
  it('registra una sesión desde el detalle con minutos personalizados', () => {
    cy.abrirEntrenamiento('fuerza-core');

    // Validación del formulario
    cy.get('input[type="number"]').clear();
    cy.contains('button', 'Registrar sesión completada').click();
    cy.get('[role="alert"]').should('contain', 'Ingresa una duración entre 1 y 300 minutos.');

    // Registro correcto (mutation GraphQL)
    cy.get('input[type="number"]').type('40');
    cy.contains('button', 'Registrar sesión completada').click();
    cy.contains('¡Sesión registrada!').should('be.visible');
    cy.contains('40 min · 150 kcal quemadas');

    // El historial y el progreso se actualizan en Mi plan
    cy.get('nav[aria-label="Principal"]').contains('Mi plan').click();
    cy.get('[data-testid="sesion"]').should('have.length', 1).and('contain', 'Core en casa');
    cy.contains('150 kcal');
  });

  it('arma un plan semanal, cambia el día, completa y quita entrenamientos', () => {
    // Agrega dos entrenamientos al plan
    cy.abrirEntrenamiento('flex-yoga');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('button', 'Quitar de mi plan');
    cy.get('[data-testid="badge-plan"]').should('have.text', '1');

    cy.abrirEntrenamiento('cardio-intervalos');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.get('[data-testid="badge-plan"]').should('have.text', '2');

    // Revisa el plan
    cy.get('nav[aria-label="Principal"]').contains('Mi plan').click();
    cy.get('[data-testid="plan-item"]').should('have.length', 2);

    // Mueve el yoga al domingo: queda al final del plan
    cy.contains('[data-testid="plan-item"]', 'Yoga de mañana').find('select').select('Domingo');
    cy.get('[data-testid="plan-item"]').last().should('contain', 'Yoga de mañana');

    // Completa el entrenamiento de intervalos
    cy.contains('[data-testid="plan-item"]', 'Intervalos en cinta').contains('button', 'Completado').click();
    cy.get('[data-testid="sesion"]').should('have.length', 1).and('contain', 'Intervalos en cinta');
    cy.contains('Sesiones completadas').prev().should('have.text', '1');

    // El plan se mantiene al recargar (localStorage)
    cy.reload();
    cy.get('[data-testid="plan-item"]').should('have.length', 2);

    // Quita el yoga del plan
    cy.get('button[aria-label="Quitar Yoga de mañana del plan"]').click();
    cy.get('[data-testid="plan-item"]').should('have.length', 1);
    cy.get('[data-testid="badge-plan"]').should('have.text', '1');
  });
});
