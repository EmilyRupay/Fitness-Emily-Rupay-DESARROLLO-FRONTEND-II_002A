import { Link } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import ResumenProgreso from '../components/ResumenProgreso';

const pasos = [
  { icono: '🔎', titulo: 'Explora', texto: 'Revisa los entrenamientos por categoría: cardio, fuerza, flexibilidad o HIIT.' },
  { icono: '📅', titulo: 'Planifica', texto: 'Agrega los que más te gusten a tu plan y asígnales un día de la semana.' },
  { icono: '📈', titulo: 'Registra', texto: 'Marca cada sesión completada y sigue tus minutos y calorías quemadas.' },
];

export default function Inicio() {
  const { resumen, plan } = usePlan();

  return (
    <>
      <section className="hero">
        <div className="contenedor hero__inner">
          <p className="hero__eyebrow">Tu entrenamiento, tu ritmo</p>
          <h1 className="hero__titulo">Planifica y sigue tus entrenamientos</h1>
          <p className="hero__texto">
            Elige rutinas, arma tu plan semanal y registra cada sesión para ver cómo avanzas.
          </p>
          <div className="hero__acciones">
            <Link to="/entrenamientos" className="btn btn--primario btn--lg">Ver entrenamientos</Link>
            <Link to="/mi-plan" className="btn btn--fantasma btn--lg">
              Mi plan {plan.length > 0 && `(${plan.length})`}
            </Link>
          </div>
        </div>
      </section>

      <section className="contenedor seccion">
        <h2 className="seccion__titulo">Cómo funciona</h2>
        <ol className="pasos">
          {pasos.map((p) => (
            <li key={p.titulo} className="paso">
              <span className="paso__icono" aria-hidden="true">{p.icono}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="contenedor seccion seccion--sin-top">
        <h2 className="seccion__titulo">Tu progreso</h2>
        <ResumenProgreso resumen={resumen} />
      </section>
    </>
  );
}
