import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { getEntrenamientos } from '../services/api';
import { CATEGORIAS, NIVELES } from '../utils/constantes';
import EntrenamientoCard from '../components/EntrenamientoCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EstadoVacio from '../components/EstadoVacio';

export default function Entrenamientos() {
  // La categoría se guarda en la URL (?categoria=...) y se envía a la API REST
  const [searchParams, setSearchParams] = useSearchParams();
  const categoria = searchParams.get('categoria') ?? '';
  const [busqueda, setBusqueda] = useState('');
  const [nivel, setNivel] = useState('');

  const { data, loading, error, reintentar } = useFetch(() => getEntrenamientos(categoria), [categoria]);

  // Búsqueda por texto y filtro por nivel se resuelven en el cliente
  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return (data ?? []).filter(
      (e) =>
        (!nivel || e.nivel === nivel) &&
        (!q || [e.titulo, e.descripcion, e.entrenador].some((t) => t.toLowerCase().includes(q)))
    );
  }, [data, busqueda, nivel]);

  const cambiarCategoria = (valor) => setSearchParams(valor ? { categoria: valor } : {});

  return (
    <section className="contenedor seccion">
      <header className="pagina__cabecera">
        <h1>Entrenamientos disponibles</h1>
        <p>Elige un entrenamiento para ver sus ejercicios, repeticiones y calorías.</p>
      </header>

      <div className="filtros" role="search">
        <label className="campo">
          <span className="campo__label">Buscar</span>
          <input
            type="search"
            className="campo__input"
            placeholder="Nombre, descripción o entrenador…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </label>
        <label className="campo">
          <span className="campo__label">Categoría</span>
          <select className="campo__input" value={categoria} onChange={(e) => cambiarCategoria(e.target.value)}>
            <option value="">Todas</option>
            {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="campo">
          <span className="campo__label">Nivel</span>
          <select className="campo__input" value={nivel} onChange={(e) => setNivel(e.target.value)}>
            <option value="">Todos</option>
            {NIVELES.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>

      {loading && <Loader texto="Cargando entrenamientos…" />}
      {error && <ErrorMessage mensaje={error} onReintentar={reintentar} />}

      {!loading && !error && (
        <>
          <p className="resultado-conteo" aria-live="polite">
            {filtrados.length} {filtrados.length === 1 ? 'entrenamiento encontrado' : 'entrenamientos encontrados'}
          </p>
          {filtrados.length > 0 ? (
            <div className="grilla">
              {filtrados.map((e) => <EntrenamientoCard key={e.id} entrenamiento={e} />)}
            </div>
          ) : (
            <EstadoVacio icono="🔍" titulo="No encontramos entrenamientos">
              <p>Prueba con otra búsqueda o cambia los filtros.</p>
            </EstadoVacio>
          )}
        </>
      )}
    </section>
  );
}
