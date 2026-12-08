import { useState } from 'react';
import useRegistrarSesion from '../hooks/useRegistrarSesion';

// Formulario para registrar una sesión realizada (mutation GraphQL RegistrarSesion).
export default function RegistrarSesionForm({ entrenamiento }) {
  const [duracion, setDuracion] = useState(String(entrenamiento.duracion));
  const [errorLocal, setErrorLocal] = useState('');
  const { registrar, loading, error, sesion, reset } = useRegistrarSesion();

  const onSubmit = async (e) => {
    e.preventDefault();
    const minutos = Number(duracion);
    if (!Number.isInteger(minutos) || minutos < 1 || minutos > 300) {
      setErrorLocal('Ingresa una duración entre 1 y 300 minutos.');
      return;
    }
    setErrorLocal('');
    await registrar(entrenamiento, minutos);
  };

  if (sesion) {
    return (
      <div className="alerta alerta--exito" role="status">
        <p>
          <strong>¡Sesión registrada!</strong> {sesion.duracion} min · {sesion.caloriasQuemadas} kcal quemadas.
        </p>
        <button type="button" className="btn btn--secundario btn--sm" onClick={reset}>
          Registrar otra
        </button>
      </div>
    );
  }

  return (
    <form className="registro" onSubmit={onSubmit} noValidate>
      <label className="campo">
        <span className="campo__label">Minutos entrenados</span>
        <input
          type="number"
          className="campo__input"
          min="1"
          max="300"
          value={duracion}
          onChange={(e) => setDuracion(e.target.value)}
        />
      </label>
      {(errorLocal || error) && (
        <p className="registro__error" role="alert">{errorLocal || error.message}</p>
      )}
      <button type="submit" className="btn btn--exito btn--bloque" disabled={loading}>
        {loading ? 'Registrando…' : 'Registrar sesión completada'}
      </button>
    </form>
  );
}
