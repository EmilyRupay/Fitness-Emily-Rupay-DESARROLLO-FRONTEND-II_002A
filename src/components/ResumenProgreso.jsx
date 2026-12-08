import { formatMinutos } from '../utils/format';

export default function ResumenProgreso({ resumen }) {
  const items = [
    { icono: '✅', valor: resumen.sesiones, etiqueta: 'Sesiones completadas' },
    { icono: '⏱', valor: formatMinutos(resumen.minutos), etiqueta: 'Tiempo entrenado' },
    { icono: '🔥', valor: `${resumen.calorias} kcal`, etiqueta: 'Calorías quemadas' },
  ];

  return (
    <ul className="progreso" aria-label="Resumen de progreso">
      {items.map(({ icono, valor, etiqueta }) => (
        <li key={etiqueta} className="progreso__item">
          <span className="progreso__icono" aria-hidden="true">{icono}</span>
          <strong className="progreso__valor">{valor}</strong>
          <span className="progreso__etiqueta">{etiqueta}</span>
        </li>
      ))}
    </ul>
  );
}
