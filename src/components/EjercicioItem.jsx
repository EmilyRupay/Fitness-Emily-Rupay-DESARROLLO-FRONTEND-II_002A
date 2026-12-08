export default function EjercicioItem({ ejercicio, numero }) {
  const { nombre, series, repeticiones, descansoSegundos, calorias, musculo } = ejercicio;

  return (
    <li className="ejercicio" data-testid="ejercicio">
      <span className="ejercicio__numero" aria-hidden="true">{numero}</span>
      <div className="ejercicio__info">
        <h3 className="ejercicio__nombre">{nombre}</h3>
        <p className="ejercicio__musculo">{musculo}</p>
      </div>
      <dl className="ejercicio__datos">
        <div><dt>Series</dt><dd>{series}</dd></div>
        <div><dt>Repeticiones</dt><dd>{repeticiones}</dd></div>
        <div><dt>Descanso</dt><dd>{descansoSegundos ? `${descansoSegundos} s` : '—'}</dd></div>
        <div><dt>Calorías</dt><dd>{calorias} kcal</dd></div>
      </dl>
    </li>
  );
}
