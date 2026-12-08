import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp, sembrarPlan } from './test-utils';

describe('App y navegación', () => {
  test('la página de inicio presenta la app y el progreso', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { level: 1, name: 'Planifica y sigue tus entrenamientos' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cómo funciona' })).toBeInTheDocument();
    expect(screen.getByText('Sesiones completadas')).toBeInTheDocument();
  });

  test('el botón principal lleva al listado de entrenamientos', async () => {
    renderApp('/');
    await userEvent.click(screen.getByRole('link', { name: 'Ver entrenamientos' }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument();
  });

  test('el inicio muestra cuántos entrenamientos hay en el plan', () => {
    sembrarPlan({ plan: [{ entrenamiento: { id: 'x', titulo: 'X' }, dia: 'Lunes' }], sesiones: [] });
    renderApp('/');
    expect(screen.getByRole('link', { name: 'Mi plan (1)' })).toBeInTheDocument();
  });

  test('el menú móvil se abre y se cierra al navegar', async () => {
    renderApp('/');
    const toggle = screen.getByRole('button', { name: 'Abrir menú' });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Principal' })).toHaveClass('is-open');

    const nav = screen.getByRole('navigation', { name: 'Principal' });
    await userEvent.click(nav.querySelector('a[href="/mi-plan"]'));
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('heading', { name: 'Mi plan de entrenamiento' })).toBeInTheDocument();
  });

  test('una ruta inexistente muestra la página 404', async () => {
    renderApp('/ruta-que-no-existe');
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Volver al inicio' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Planifica y sigue tus entrenamientos' })).toBeInTheDocument();
  });
});
