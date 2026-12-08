import { claseCategoria, formatFecha, formatMinutos, pluralizar } from './format';

describe('utilidades de formato', () => {
  test('formatMinutos muestra minutos y horas', () => {
    expect(formatMinutos(45)).toBe('45 min');
    expect(formatMinutos(60)).toBe('1 h');
    expect(formatMinutos(95)).toBe('1 h 35 min');
  });

  test('pluralizar usa singular o plural según la cantidad', () => {
    expect(pluralizar(1, 'sesión', 'sesiones')).toBe('1 sesión');
    expect(pluralizar(3, 'sesión', 'sesiones')).toBe('3 sesiones');
    expect(pluralizar(2, 'ejercicio')).toBe('2 ejercicios');
  });

  test('claseCategoria genera una clase CSS sin tildes ni mayúsculas', () => {
    expect(claseCategoria('Fuerza')).toBe('chip--fuerza');
    expect(claseCategoria('HIIT')).toBe('chip--hiit');
  });

  test('formatFecha devuelve una fecha legible en español', () => {
    expect(formatFecha('2026-12-08T12:00:00.000Z')).toMatch(/8/);
  });
});
