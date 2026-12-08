// Utilidades de formato para la interfaz.

export function formatMinutos(minutos) {
  if (minutos < 60) return `${minutos} min`;
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  return resto ? `${horas} h ${resto} min` : `${horas} h`;
}

export function formatFecha(iso) {
  return new Date(iso).toLocaleDateString('es-CL', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export const pluralizar = (n, singular, plural = `${singular}s`) => `${n} ${n === 1 ? singular : plural}`;

// Clase CSS para cada categoría (colores de los chips)
export const claseCategoria = (categoria) =>
  `chip--${categoria.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')}`;
