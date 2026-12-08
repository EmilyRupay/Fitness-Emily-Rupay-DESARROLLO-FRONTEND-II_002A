import { createContext, useContext, useEffect, useState } from 'react';
import { DIAS, STORAGE_KEY } from '../utils/constantes';

// Guarda el plan semanal del usuario y el historial de sesiones registradas.
// Se persiste en localStorage para no perderlo al recargar la página.
const PlanContext = createContext(null);

const estadoVacio = { plan: [], sesiones: [] };

function leerGuardado() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    return guardado ? { ...estadoVacio, ...JSON.parse(guardado) } : estadoVacio;
  } catch {
    return estadoVacio;
  }
}

export function PlanProvider({ children }) {
  const [estado, setEstado] = useState(leerGuardado);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
    } catch {
      // Almacenamiento no disponible (modo privado, etc.)
    }
  }, [estado]);

  const estaEnPlan = (id) => estado.plan.some((item) => item.entrenamiento.id === id);

  const agregarAlPlan = (entrenamiento, dia = DIAS[0]) =>
    setEstado((e) =>
      e.plan.some((item) => item.entrenamiento.id === entrenamiento.id)
        ? e
        : { ...e, plan: [...e.plan, { entrenamiento, dia }] }
    );

  const quitarDelPlan = (id) =>
    setEstado((e) => ({ ...e, plan: e.plan.filter((item) => item.entrenamiento.id !== id) }));

  const cambiarDia = (id, dia) =>
    setEstado((e) => ({
      ...e,
      plan: e.plan.map((item) => (item.entrenamiento.id === id ? { ...item, dia } : item)),
    }));

  // Agrega una sesión al historial (la más reciente primero)
  const agregarSesion = (sesion) => setEstado((e) => ({ ...e, sesiones: [sesion, ...e.sesiones] }));

  const limpiarHistorial = () => setEstado((e) => ({ ...e, sesiones: [] }));

  const resumen = estado.sesiones.reduce(
    (acc, s) => ({
      sesiones: acc.sesiones + 1,
      minutos: acc.minutos + s.duracion,
      calorias: acc.calorias + s.caloriasQuemadas,
    }),
    { sesiones: 0, minutos: 0, calorias: 0 }
  );

  const value = {
    plan: estado.plan,
    sesiones: estado.sesiones,
    resumen,
    estaEnPlan,
    agregarAlPlan,
    quitarDelPlan,
    cambiarDia,
    agregarSesion,
    limpiarHistorial,
  };

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error('usePlan debe usarse dentro de <PlanProvider>');
  return ctx;
}
