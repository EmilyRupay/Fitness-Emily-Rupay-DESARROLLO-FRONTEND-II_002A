import { screen, waitFor, waitForElementToBeRemoved, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp } from '../test-utils';

const esperarCarga = () => waitForElementToBeRemoved(() => screen.queryByText('Cargando entrenamientos…'));

describe('Página de entrenamientos (API REST)', () => {
  test('lista los entrenamientos obtenidos desde la API REST', async () => {
    renderApp('/entrenamientos');
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…');
    await esperarCarga();

    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(8);
    expect(screen.getByText('8 entrenamientos encontrados')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Yoga de mañana' })).toBeInTheDocument();
  });

  test('filtra por categoría consultando nuevamente la API', async () => {
    const pedidas = [];
    server.events.on('request:start', ({ request }) => pedidas.push(request.url));
    renderApp('/entrenamientos');
    await esperarCarga();

    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Categoría' }), 'Cardio');
    await waitFor(() => expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(2));

    const tarjetas = screen.getAllByTestId('entrenamiento-card');
    tarjetas.forEach((t) => expect(within(t).getByText('Cardio')).toBeInTheDocument());
    expect(pedidas.some((u) => u.includes('categoria=Cardio'))).toBe(true);
    server.events.removeAllListeners();
  });

  test('busca por texto y filtra por nivel en el cliente', async () => {
    renderApp('/entrenamientos');
    await esperarCarga();

    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar' }), 'valentina');
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(2);

    await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Nivel' }), 'Avanzado');
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(1);
    expect(screen.getByText('1 entrenamiento encontrado')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Piernas y glúteos' })).toBeInTheDocument();
  });

  test('muestra un estado vacío cuando no hay coincidencias', async () => {
    renderApp('/entrenamientos');
    await esperarCarga();
    await userEvent.type(screen.getByRole('searchbox', { name: 'Buscar' }), 'natación');
    expect(screen.getByRole('heading', { name: 'No encontramos entrenamientos' })).toBeInTheDocument();
  });

  test('muestra el error del servidor y se recupera al reintentar', async () => {
    server.use(
      http.get('*/api/entrenamientos', () => HttpResponse.json({ mensaje: 'Servidor en mantención' }, { status: 500 }), {
        once: true,
      })
    );
    renderApp('/entrenamientos');

    expect(await screen.findByRole('alert')).toHaveTextContent('Servidor en mantención');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(await screen.findAllByTestId('entrenamiento-card')).toHaveLength(8);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('respeta la categoría que viene en la URL', async () => {
    renderApp('/entrenamientos?categoria=Flexibilidad');
    await esperarCarga();
    expect(screen.getByRole('combobox', { name: 'Categoría' })).toHaveValue('Flexibilidad');
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(2);
  });
});
