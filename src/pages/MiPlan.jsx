import { Link } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import { DIAS } from '../utils/constantes';
import useRegistrarSesion from '../hooks/useRegistrarSesion';
import EstadoVacio from '../components/EstadoVacio';
import ResumenProgreso from '../components/ResumenProgreso';
import { formatFecha, formatMinutos, pluralizar } from '../utils/format';

export default function MiPlan() {
  const { plan, sesiones, resumen, quitarDelPlan, cambiarDia, limpiarHistorial } = usePlan();
  const { registrar, loading, error } = useRegistrarSesion();

  // El plan se muestra ordenado por día de la semana
  const planOrdenado = [...plan].sort((a, b) => DIAS.indexOf(a.dia) - DIAS.indexOf(b.dia));

  return (
    <section className="contenedor seccion">
      <header className="pagina__cabecera">
        <h1>Mi plan de entrenamiento</h1>
        <p>Organiza tu semana y registra cada sesión que completes.</p>
      </header>

      <ResumenProgreso resumen={resumen} />

      <div className="mi-plan">
        <section aria-labelledby="titulo-plan">
          <h2 id="titulo-plan" className="seccion__titulo">Plan semanal</h2>

          {error && <p className="registro__error" role="alert">{error.message}</p>}

          {planOrdenado.length === 0 ? (
            <EstadoVacio icono="📅" titulo="Tu plan está vacío">
              <p>Agrega entrenamientos desde el catálogo para armar tu semana.</p>
              <Link to="/entrenamientos" className="btn btn--primario">Explorar entrenamientos</Link>
            </EstadoVacio>
          ) : (
            <ul className="plan-lista">
              {planOrdenado.map(({ entrenamiento: e, dia }) => (
                <li key={e.id} className="card plan-item" data-testid="plan-item">
                  <span className="plan-item__icono" aria-hidden="true">{e.icono}</span>
                  <div className="plan-item__info">
                    <Link to={`/entrenamientos/${e.id}`} className="plan-item__titulo">{e.titulo}</Link>
                    <p className="plan-item__meta">{e.categoria} · {formatMinutos(e.duracion)}</p>
                  </div>
                  <label className="campo campo--inline plan-item__dia">
                    <span className="sr-only">Día para {e.titulo}</span>
                    <select className="campo__input" value={dia} onChange={(ev) => cambiarDia(e.id, ev.target.value)}>
                      {DIAS.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </label>
                  <div className="plan-item__acciones">
                    <button
                      type="button"
                      className="btn btn--exito btn--sm"
                      disabled={loading}
                      onClick={() => registrar(e, e.duracion)}
                    >
                      ✓ Completado
                    </button>
                    <button
                      type="button"
                      className="btn btn--texto btn--sm"
                      aria-label={`Quitar ${e.titulo} del plan`}
                      onClick={() => quitarDelPlan(e.id)}
                    >
                      Quitar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="titulo-historial" className="card historial">
          <div className="card__cuerpo">
            <div className="historial__cabecera">
              <h2 id="titulo-historial" className="card__titulo">Historial</h2>
              {sesiones.length > 0 && (
                <button type="button" className="btn btn--texto btn--sm" onClick={limpiarHistorial}>
                  Limpiar
                </button>
              )}
            </div>
            {sesiones.length === 0 ? (
              <p className="historial__vacio">Aún no registras sesiones.</p>
            ) : (
              <>
                <p className="resultado-conteo">{pluralizar(sesiones.length, 'sesión', 'sesiones')}</p>
                <ul className="historial__lista">
                  {sesiones.map((s) => (
                    <li key={s.id} className="historial__item" data-testid="sesion">
                      <strong>{s.titulo}</strong>
                      <span>{formatFecha(s.fecha)} · {formatMinutos(s.duracion)} · {s.caloriasQuemadas} kcal</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
