import { GRAPHQL_URL } from '../config/env';

// Prueba directa del backend mock GraphQL (reglas de negocio de los handlers).
const consultar = (operationName, query, variables) =>
  fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ operationName, query, variables }),
  }).then((r) => r.json());

const DETALLE = 'query GetDetalleEntrenamiento($id: ID!) { detalleEntrenamiento(entrenamientoId: $id) { id } }';
const REGISTRAR =
  'mutation RegistrarSesion($entrenamientoId: ID!, $duracion: Int!) { registrarSesion(entrenamientoId: $entrenamientoId, duracion: $duracion) { id } }';

describe('handlers GraphQL del backend mock', () => {
  test('GetDetalleEntrenamiento suma las calorías de todos los ejercicios', async () => {
    const { data } = await consultar('GetDetalleEntrenamiento', DETALLE, { id: 'fuerza-core' });
    expect(data.detalleEntrenamiento.caloriasQuemadas).toBe(25 + 30 + 20);
    expect(data.detalleEntrenamiento.totalEjercicios).toBe(3);
  });

  test('GetDetalleEntrenamiento devuelve un error si el id no existe', async () => {
    const { errors } = await consultar('GetDetalleEntrenamiento', DETALLE, { id: 'nada' });
    expect(errors[0].message).toMatch('No hay detalle');
  });

  test('RegistrarSesion escala las calorías según los minutos entrenados', async () => {
    // Core en casa: 20 min y 75 kcal → 40 min son 150 kcal
    const { data } = await consultar('RegistrarSesion', REGISTRAR, { entrenamientoId: 'fuerza-core', duracion: 40 });
    expect(data.registrarSesion).toEqual(
      expect.objectContaining({ entrenamientoId: 'fuerza-core', duracion: 40, caloriasQuemadas: 150 })
    );
  });

  test('RegistrarSesion rechaza entrenamientos inexistentes', async () => {
    const { errors } = await consultar('RegistrarSesion', REGISTRAR, { entrenamientoId: 'x', duracion: 10 });
    expect(errors[0].message).toBe('El entrenamiento que intentas registrar no existe.');
  });

  test('RegistrarSesion rechaza duraciones fuera de rango', async () => {
    const { errors } = await consultar('RegistrarSesion', REGISTRAR, { entrenamientoId: 'flex-yoga', duracion: 500 });
    expect(errors[0].message).toBe('La duración debe estar entre 1 y 300 minutos.');
  });
});
