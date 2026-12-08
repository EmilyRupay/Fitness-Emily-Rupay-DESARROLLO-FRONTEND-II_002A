import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';

const enlaces = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/entrenamientos', label: 'Entrenamientos' },
  { to: '/mi-plan', label: 'Mi plan' },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const { plan } = usePlan();
  const cerrar = () => setAbierto(false);

  return (
    <header className="navbar">
      <div className="contenedor navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="FitTrack, ir al inicio" onClick={cerrar}>
          <span aria-hidden="true">🏋️</span> Fit<strong>Track</strong>
        </Link>

        <button
          className="navbar__toggle"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((a) => !a)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="menu-principal" aria-label="Principal" className={`navbar__links ${abierto ? 'is-open' : ''}`}>
          {enlaces.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className="navbar__link" onClick={cerrar}>
              {label}
              {to === '/mi-plan' && plan.length > 0 && (
                <span className="badge" data-testid="badge-plan" aria-label={`${plan.length} en tu plan`}>
                  {plan.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
