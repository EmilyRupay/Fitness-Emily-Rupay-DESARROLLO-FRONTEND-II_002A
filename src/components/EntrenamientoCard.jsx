import { Link } from 'react-router-dom';
import { claseCategoria, formatMinutos } from '../utils/format';
import { usePlan } from '../context/PlanContext';

export default function EntrenamientoCard({ entrenamiento }) {
  const { id, titulo, categoria, duracion, nivel, icono, descripcion, color } = entrenamiento;
  const { estaEnPlan } = usePlan();

  return (
    <article className="card entrenamiento-card" data-testid="entrenamiento-card">
      <div
        className="entrenamiento-card__portada"
        style={{ background: `linear-gradient(135deg, ${color[0]}, ${color[1]})` }}
      >
        <span className="entrenamiento-card__icono" aria-hidden="true">{icono}</span>
        {estaEnPlan(id) && <span className="chip chip--claro">✓ En tu plan</span>}
      </div>
      <div className="card__cuerpo">
        <h3 className="card__titulo">{titulo}</h3>
        <ul className="lista-chips" aria-label="Características">
          <li className={`chip ${claseCategoria(categoria)}`}>{categoria}</li>
          <li className="chip">⏱ {formatMinutos(duracion)}</li>
          <li className="chip">{nivel}</li>
        </ul>
        <p className="entrenamiento-card__descripcion">{descripcion}</p>
        <Link to={`/entrenamientos/${id}`} className="btn btn--primario btn--bloque">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
