import { API_URL } from '../config/env';

// Cliente REST para el backend mock (MSW).
async function request(path) {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) {
    let mensaje = `Error ${res.status} al consultar el servidor`;
    try {
      const body = await res.json();
      if (body?.mensaje) mensaje = body.mensaje;
    } catch {
      // Respuesta sin JSON: se mantiene el mensaje genérico
    }
    throw new Error(mensaje);
  }
  return res.json();
}

export const getEntrenamientos = (categoria) =>
  request(categoria ? `/entrenamientos?categoria=${encodeURIComponent(categoria)}` : '/entrenamientos');

export const getEntrenamiento = (id) => request(`/entrenamientos/${encodeURIComponent(id)}`);
