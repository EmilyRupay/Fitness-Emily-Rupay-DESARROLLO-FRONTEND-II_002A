import { http, graphql, HttpResponse, delay } from 'msw';
import { entrenamientos, detalles } from './data';

// Latencia simulada para ver los estados de carga en el navegador.
// En las pruebas (MODE === 'test') no se espera, para que sean rápidas.
export const LATENCIA_MS = import.meta.env.MODE === 'test' ? 0 : 500;

const caloriasTotales = (ejercicios) => ejercicios.reduce((total, e) => total + e.calorias, 0);

let contadorSesiones = 0;

export const handlers = [
  // ───────────────────────── REST ─────────────────────────

  // GET /api/entrenamientos?categoria=Fuerza → lista de entrenamientos
  http.get('*/api/entrenamientos', async ({ request }) => {
    await delay(LATENCIA_MS);
    const categoria = new URL(request.url).searchParams.get('categoria');

    const resultado = categoria
      ? entrenamientos.filter((e) => e.categoria === categoria)
      : entrenamientos;

    return HttpResponse.json(resultado);
  }),

  // GET /api/entrenamientos/:id → un entrenamiento (404 si no existe)
  http.get('*/api/entrenamientos/:id', async ({ params }) => {
    await delay(LATENCIA_MS);
    const entrenamiento = entrenamientos.find((e) => e.id === params.id);

    if (!entrenamiento) {
      return HttpResponse.json(
        { mensaje: `No existe el entrenamiento "${params.id}"` },
        { status: 404 }
      );
    }
    return HttpResponse.json(entrenamiento);
  }),

  // ──────────────────────── GraphQL ───────────────────────

  // query GetDetalleEntrenamiento($id: ID!)
  graphql.query('GetDetalleEntrenamiento', async ({ variables }) => {
    await delay(LATENCIA_MS);
    const detalle = detalles[variables.id];

    if (!detalle) {
      return HttpResponse.json({
        errors: [{ message: `No hay detalle para el entrenamiento "${variables.id}"` }],
      });
    }

    return HttpResponse.json({
      data: {
        detalleEntrenamiento: {
          __typename: 'DetalleEntrenamiento',
          id: variables.id,
          caloriasQuemadas: caloriasTotales(detalle.ejercicios),
          totalEjercicios: detalle.ejercicios.length,
          equipamiento: detalle.equipamiento,
          ejercicios: detalle.ejercicios.map((e) => ({ __typename: 'Ejercicio', ...e })),
        },
      },
    });
  }),

  // mutation RegistrarSesion($entrenamientoId: ID!, $duracion: Int!)
  graphql.mutation('RegistrarSesion', async ({ variables }) => {
    await delay(LATENCIA_MS);
    const { entrenamientoId, duracion } = variables;
    const entrenamiento = entrenamientos.find((e) => e.id === entrenamientoId);

    if (!entrenamiento) {
      return HttpResponse.json({
        errors: [{ message: 'El entrenamiento que intentas registrar no existe.' }],
      });
    }
    if (!Number.isInteger(duracion) || duracion < 1 || duracion > 300) {
      return HttpResponse.json({
        errors: [{ message: 'La duración debe estar entre 1 y 300 minutos.' }],
      });
    }

    // Las calorías se escalan según los minutos realmente entrenados
    const base = caloriasTotales(detalles[entrenamientoId].ejercicios);
    const caloriasQuemadas = Math.round((base * duracion) / entrenamiento.duracion);
    contadorSesiones += 1;

    return HttpResponse.json({
      data: {
        registrarSesion: {
          __typename: 'Sesion',
          id: `S-${Date.now()}-${contadorSesiones}`,
          entrenamientoId,
          fecha: new Date().toISOString(),
          duracion,
          caloriasQuemadas,
        },
      },
    });
  }),
];
