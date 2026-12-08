import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { renderApp } from '../test-utils';
import { STORAGE_KEY } from '../utils/constantes';

describe('Detalle de entrenamiento (REST + GraphQL)', () => {
  test('combina la información REST con los ejercicios obtenidos por GraphQL', async () => {
    renderApp('/entrenamientos/fuerza-tren-superior');

    // Datos generales (REST)
    expect(await screen.findByRole('heading', { level: 1, name: /Fuerza tren superior/ })).toBeInTheDocument();
    expect(screen.getByText('Valentina Soto')).toBeInTheDocument();

    // Detalle (GraphQL)
    const ejercicios = await screen.findAllByTestId('ejercicio');
    expect(ejercicios).toHaveLength(5);
    expect(within(ejercicios[0]).getByRole('heading', { name: 'Press de banca con mancuernas' })).toBeInTheDocument();
    expect(within(ejercicios[0]).getByText('4')).toBeInTheDocument(); // Series
    expect(screen.getByTestId('calorias-totales')).toHaveTextContent('225 kcal');
    expect(screen.getByText(/Equipamiento: Mancuernas, Banco/)).toBeInTheDocument();
  });

  test('agrega y quita el entrenamiento del plan', async () => {
    renderApp('/entrenamientos/flex-yoga');
    const agregar = await screen.findByRole('button', { name: 'Agregar a mi plan' });

    await userEvent.click(agregar);
    expect(screen.getByRole('button', { name: 'Quitar de mi plan' })).toBeInTheDocument();
    expect(screen.getByTestId('badge-plan')).toHaveTextContent('1');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).plan[0].entrenamiento.id).toBe('flex-yoga');

    await userEvent.click(screen.getByRole('button', { name: 'Quitar de mi plan' }));
    expect(screen.getByRole('button', { name: 'Agregar a mi plan' })).toBeInTheDocument();
    expect(screen.queryByTestId('badge-plan')).not.toBeInTheDocument();
  });

  test('registra una sesión con la mutation GraphQL y muestra las calorías', async () => {
    renderApp('/entrenamientos/fuerza-core');
    const minutos = await screen.findByRole('spinbutton', { name: 'Minutos entrenados' });
    expect(minutos).toHaveValue(20);

    await userEvent.clear(minutos);
    await userEvent.type(minutos, '40');
    await userEvent.click(screen.getByRole('button', { name: 'Registrar sesión completada' }));

    expect(await screen.findByText('¡Sesión registrada!')).toBeInTheDocument();
    expect(screen.getByText(/40 min · 150 kcal quemadas/)).toBeInTheDocument();

    // Permite registrar otra sesión
    await userEvent.click(screen.getByRole('button', { name: 'Registrar otra' }));
    expect(screen.getByRole('button', { name: 'Registrar sesión completada' })).toBeInTheDocument();
  });

  test('valida la duración antes de enviar la mutation', async () => {
    renderApp('/entrenamientos/fuerza-core');
    const minutos = await screen.findByRole('spinbutton', { name: 'Minutos entrenados' });
    await userEvent.clear(minutos);
    await userEvent.click(screen.getByRole('button', { name: 'Registrar sesión completada' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Ingresa una duración entre 1 y 300 minutos.');
  });

  test('muestra el error si la mutation falla', async () => {
    server.use(
      graphql.mutation('RegistrarSesion', () =>
        HttpResponse.json({ errors: [{ message: 'No se pudo guardar la sesión' }] })
      )
    );
    renderApp('/entrenamientos/fuerza-core');
    await userEvent.click(await screen.findByRole('button', { name: 'Registrar sesión completada' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo guardar la sesión');
  });

  test('muestra el error de GraphQL y permite reintentar la consulta', async () => {
    server.use(
      graphql.query(
        'GetDetalleEntrenamiento',
        () => HttpResponse.json({ errors: [{ message: 'GraphQL no disponible' }] }),
        { once: true }
      )
    );
    renderApp('/entrenamientos/hiit-tabata');

    expect(await screen.findByRole('alert')).toHaveTextContent('GraphQL no disponible');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findAllByTestId('ejercicio')).toHaveLength(3);
  });

  test('muestra un error si el entrenamiento no existe (404 REST)', async () => {
    renderApp('/entrenamientos/no-existe');
    expect(await screen.findByRole('alert')).toHaveTextContent('No existe el entrenamiento "no-existe"');
    expect(screen.getByRole('link', { name: '← Volver a entrenamientos' })).toBeInTheDocument();
  });

  test('desde el listado se navega al detalle del entrenamiento', async () => {
    renderApp('/entrenamientos');
    const tarjetas = await screen.findAllByTestId('entrenamiento-card');
    await userEvent.click(within(tarjetas[5]).getByRole('link', { name: 'Ver detalle' }));
    expect(await screen.findByRole('heading', { level: 1, name: /Yoga de mañana/ })).toBeInTheDocument();
  });
});
