import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import useFetch from '../hooks/useFetch';
import { getEntrenamiento } from '../services/api';
import { GET_DETALLE_ENTRENAMIENTO } from '../graphql/queries';
import { usePlan } from '../context/PlanContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EjercicioItem from '../components/EjercicioItem';
import RegistrarSesionForm from '../components/RegistrarSesionForm';
import { claseCategoria, formatMinutos } from '../utils/format';

export default function EntrenamientoDetalle() {
  const { id } = useParams();
  const { estaEnPlan, agregarAlPlan, quitarDelPlan } = usePlan();

  // 1) Información general del entrenamiento → REST
  const general = useFetch(() => getEntrenamiento(id), [id]);
  const entrenamiento = general.data;

  // 2) Ejercicios, repeticiones y calorías → GraphQL (Apollo Client)
  const { data, loading, error, refetch } = useQuery(GET_DETALLE_ENTRENAMIENTO, {
    variables: { id },
    notifyOnNetworkStatusChange: true,
  });
  const detalle = data?.detalleEntrenamiento;

  if (general.loading) {
    return <div className="contenedor seccion"><Loader texto="Cargando entrenamiento…" /></div>;
  }

  if (general.error) {
    return (
      <div className="contenedor seccion">
        <ErrorMessage mensaje={general.error} onReintentar={general.reintentar} />
        <Link to="/entrenamientos" className="enlace">← Volver a entrenamientos</Link>
      </div>
    );
  }

  const enPlan = estaEnPlan(entrenamiento.id);

  return (
    <>
      <section
        className="detalle-hero"
        style={{ background: `linear-gradient(135deg, ${entrenamiento.color[0]}, ${entrenamiento.color[1]})` }}
      >
        <div className="contenedor">
          <nav aria-label="Ruta de navegación" className="migas">
            <Link to="/">Inicio</Link> / <Link to="/entrenamientos">Entrenamientos</Link> / <span>{entrenamiento.titulo}</span>
          </nav>
          <h1 className="detalle-hero__titulo">
            <span aria-hidden="true">{entrenamiento.icono}</span> {entrenamiento.titulo}
          </h1>
          <p className="detalle-hero__meta">
            {entrenamiento.categoria} · {formatMinutos(entrenamiento.duracion)} · {entrenamiento.nivel}
          </p>
          <p className="detalle-hero__desc">{entrenamiento.descripcion}</p>
        </div>
      </section>

      <div className="contenedor seccion detalle">
        <aside className="card panel-lateral">
          <div className="card__cuerpo">
            <h2 className="card__titulo">Resumen</h2>
            <dl className="info-lista">
              <div><dt>Categoría</dt><dd><span className={`chip ${claseCategoria(entrenamiento.categoria)}`}>{entrenamiento.categoria}</span></dd></div>
              <div><dt>Duración</dt><dd>{formatMinutos(entrenamiento.duracion)}</dd></div>
              <div><dt>Nivel</dt><dd>{entrenamiento.nivel}</dd></div>
              <div><dt>Entrenador/a</dt><dd>{entrenamiento.entrenador}</dd></div>
              {detalle && (
                <div><dt>Calorías estimadas</dt><dd data-testid="calorias-totales">{detalle.caloriasQuemadas} kcal</dd></div>
              )}
            </dl>

            <button
              type="button"
              className={`btn btn--bloque ${enPlan ? 'btn--secundario' : 'btn--primario'}`}
              onClick={() => (enPlan ? quitarDelPlan(entrenamiento.id) : agregarAlPlan(entrenamiento))}
            >
              {enPlan ? 'Quitar de mi plan' : 'Agregar a mi plan'}
            </button>

            <h2 className="card__titulo panel-lateral__sub">Registrar sesión</h2>
            <RegistrarSesionForm key={entrenamiento.id} entrenamiento={entrenamiento} />
          </div>
        </aside>

        <section aria-labelledby="titulo-ejercicios">
          <h2 id="titulo-ejercicios" className="seccion__titulo">Ejercicios</h2>

          {loading && <Loader texto="Cargando ejercicios…" />}
          {error && <ErrorMessage mensaje={error.message} onReintentar={() => refetch()} />}

          {detalle && !loading && (
            <>
              <p className="resultado-conteo">
                {detalle.totalEjercicios} ejercicios · Equipamiento: {detalle.equipamiento.join(', ')}
              </p>
              <ol className="ejercicios">
                {detalle.ejercicios.map((ej, i) => (
                  <EjercicioItem key={ej.id} ejercicio={ej} numero={i + 1} />
                ))}
              </ol>
            </>
          )}
        </section>
      </div>
    </>
  );
}
