import { Link } from 'react-router-dom';
import EstadoVacio from '../components/EstadoVacio';

export default function NotFound() {
  return (
    <section className="contenedor seccion">
      <EstadoVacio icono="🧭" titulo="Página no encontrada">
        <p>La ruta que buscas no existe.</p>
        <Link to="/" className="btn btn--primario">Volver al inicio</Link>
      </EstadoVacio>
    </section>
  );
}
