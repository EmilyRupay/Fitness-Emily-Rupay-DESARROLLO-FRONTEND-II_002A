import { act, renderHook } from '@testing-library/react';
import { PlanProvider, usePlan } from './PlanContext';
import { STORAGE_KEY } from '../utils/constantes';

const yoga = { id: 'flex-yoga', titulo: 'Yoga de mañana', duracion: 30 };
const core = { id: 'fuerza-core', titulo: 'Core en casa', duracion: 20 };
const wrapper = ({ children }) => <PlanProvider>{children}</PlanProvider>;

describe('PlanContext', () => {
  test('agrega entrenamientos al plan sin duplicarlos', () => {
    const { result } = renderHook(() => usePlan(), { wrapper });
    act(() => result.current.agregarAlPlan(yoga));
    act(() => result.current.agregarAlPlan(yoga));
    expect(result.current.plan).toHaveLength(1);
    expect(result.current.estaEnPlan('flex-yoga')).toBe(true);
    expect(result.current.plan[0].dia).toBe('Lunes');
  });

  test('cambia el día y quita entrenamientos del plan', () => {
    const { result } = renderHook(() => usePlan(), { wrapper });
    act(() => {
      result.current.agregarAlPlan(yoga);
      result.current.agregarAlPlan(core, 'Martes');
    });
    act(() => result.current.cambiarDia('flex-yoga', 'Viernes'));
    expect(result.current.plan.find((p) => p.entrenamiento.id === 'flex-yoga').dia).toBe('Viernes');
    expect(result.current.plan.find((p) => p.entrenamiento.id === 'fuerza-core').dia).toBe('Martes');

    act(() => result.current.quitarDelPlan('flex-yoga'));
    expect(result.current.estaEnPlan('flex-yoga')).toBe(false);
  });

  test('registra sesiones, calcula el resumen y limpia el historial', () => {
    const { result } = renderHook(() => usePlan(), { wrapper });
    act(() => {
      result.current.agregarSesion({ id: 's1', duracion: 30, caloriasQuemadas: 75 });
      result.current.agregarSesion({ id: 's2', duracion: 20, caloriasQuemadas: 75 });
    });
    expect(result.current.sesiones[0].id).toBe('s2'); // La más reciente primero
    expect(result.current.resumen).toEqual({ sesiones: 2, minutos: 50, calorias: 150 });

    act(() => result.current.limpiarHistorial());
    expect(result.current.resumen.sesiones).toBe(0);
  });

  test('persiste el plan en localStorage y lo recupera al volver a montar', () => {
    const { result, unmount } = renderHook(() => usePlan(), { wrapper });
    act(() => result.current.agregarAlPlan(core));
    unmount();

    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).plan).toHaveLength(1);
    const { result: otro } = renderHook(() => usePlan(), { wrapper });
    expect(otro.current.estaEnPlan('fuerza-core')).toBe(true);
  });

  test('si localStorage tiene datos corruptos parte con un plan vacío', () => {
    localStorage.setItem(STORAGE_KEY, '{esto no es json');
    const { result } = renderHook(() => usePlan(), { wrapper });
    expect(result.current.plan).toEqual([]);
  });

  test('si localStorage no permite guardar, la app sigue funcionando', () => {
    const espia = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceeded');
    });
    const { result } = renderHook(() => usePlan(), { wrapper });
    act(() => result.current.agregarAlPlan(yoga));
    expect(result.current.plan).toHaveLength(1);
    espia.mockRestore();
  });

  test('usePlan fuera del provider lanza un error descriptivo', () => {
    // React registra el error en consola; se silencia para mantener limpia la salida
    const espia = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => usePlan())).toThrow('usePlan debe usarse dentro de <PlanProvider>');
    espia.mockRestore();
  });
});
