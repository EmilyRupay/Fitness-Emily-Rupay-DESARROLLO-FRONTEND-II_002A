export default function EstadoVacio({ icono = '🗂️', titulo, children }) {
  return (
    <div className="vacio">
      <span className="vacio__icono" aria-hidden="true">{icono}</span>
      <h2>{titulo}</h2>
      {children}
    </div>
  );
}
