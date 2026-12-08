import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { getEntrenamiento, getEntrenamientos } from './api';

describe('servicio REST de entrenamientos', () => {
  test('getEntrenamientos devuelve la lista completa con título, duración y categoría', async () => {
    const lista = await getEntrenamientos();
    expect(lista).toHaveLength(8);
    expect(lista[0]).toEqual(
      expect.objectContaining({ titulo: expect.any(String), duracion: expect.any(Number), categoria: expect.any(String) })
    );
  });

  test('getEntrenamientos filtra por categoría usando el query param', async () => {
    const lista = await getEntrenamientos('Fuerza');
    expect(lista).toHaveLength(3);
    expect(lista.every((e) => e.categoria === 'Fuerza')).toBe(true);
  });

  test('getEntrenamiento devuelve un entrenamiento por id', async () => {
    const e = await getEntrenamiento('hiit-tabata');
    expect(e.titulo).toBe('HIIT Tabata');
  });

  test('si el servidor responde 404 se lanza el mensaje del backend', async () => {
    await expect(getEntrenamiento('no-existe')).rejects.toThrow('No existe el entrenamiento "no-existe"');
  });

  test('si la respuesta de error no es JSON se usa un mensaje genérico', async () => {
    server.use(http.get('*/api/entrenamientos', () => new HttpResponse('caído', { status: 503 })));
    await expect(getEntrenamientos()).rejects.toThrow('Error 503 al consultar el servidor');
  });
});
