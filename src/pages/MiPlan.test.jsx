import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp, sembrarPlan } from '../test-utils';
import { entrenamientos } from '../mocks/data';

const buscar = (id) => entrenamientos.find((e) => e.id === id);

describe('Mi plan', () => {
  test('muestra un estado vacío con enlace al catálogo', async () => {
    renderApp('/mi-plan');
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument();
    expect(screen.getByText('Aún no registras sesiones.')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: 'Explorar entrenamientos' }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument();
  });

  test('ordena el plan por día y permite cambiar el día', async () => {
    sembrarPlan({
      plan: [
        { entrenamiento: buscar('hiit-tabata'), dia: 'Viernes' },
        { entrenamiento: buscar('flex-yoga'), dia: 'Lunes' },
      ],
      sesiones: [],
    });
    renderApp('/mi-plan');

    let items = screen.getAllByTestId('plan-item');
    expect(within(items[0]).getByText('Yoga de mañana')).toBeInTheDocument();

    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Día para Yoga de mañana' }), 'Domingo');
    items = screen.getAllByTestId('plan-item');
    expect(within(items[0]).getByText('HIIT Tabata')).toBeInTheDocument();
    expect(within(items[1]).getByText('Yoga de mañana')).toBeInTheDocument();
  });

  test('marcar como completado registra la sesión y actualiza el progreso', async () => {
    sembrarPlan({ plan: [{ entrenamiento: buscar('flex-yoga'), dia: 'Lunes' }], sesiones: [] });
    renderApp('/mi-plan');

    await userEvent.click(screen.getByRole('button', { name: '✓ Completado' }));

    const sesion = await screen.findByTestId('sesion');
    expect(sesion).toHaveTextContent('Yoga de mañana');
    expect(sesion).toHaveTextContent('30 min · 75 kcal');
    expect(screen.getByText('1 sesión')).toBeInTheDocument();
    const progreso = screen.getByRole('list', { name: 'Resumen de progreso' });
    expect(within(progreso).getByText('75 kcal')).toBeInTheDocument();
  });

  test('quita entrenamientos del plan y limpia el historial', async () => {
    sembrarPlan({
      plan: [{ entrenamiento: buscar('fuerza-core'), dia: 'Martes' }],
      sesiones: [{ id: 's1', titulo: 'Core en casa', fecha: '2026-12-01T10:00:00Z', duracion: 20, caloriasQuemadas: 75 }],
    });
    renderApp('/mi-plan');

    await userEvent.click(screen.getByRole('button', { name: 'Quitar Core en casa del plan' }));
    expect(screen.getByRole('heading', { name: 'Tu plan está vacío' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Limpiar' }));
    expect(screen.getByText('Aún no registras sesiones.')).toBeInTheDocument();
  });

  test('muestra un error si no se puede registrar la sesión', async () => {
    server.use(
      graphql.mutation('RegistrarSesion', () => HttpResponse.json({ errors: [{ message: 'Servicio no disponible' }] }))
    );
    sembrarPlan({ plan: [{ entrenamiento: buscar('flex-yoga'), dia: 'Lunes' }], sesiones: [] });
    renderApp('/mi-plan');

    await userEvent.click(screen.getByRole('button', { name: '✓ Completado' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Servicio no disponible');
    expect(screen.queryByTestId('sesion')).not.toBeInTheDocument();
  });
});
