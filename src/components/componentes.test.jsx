import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import EstadoVacio from './EstadoVacio';
import EjercicioItem from './EjercicioItem';
import ResumenProgreso from './ResumenProgreso';
import EntrenamientoCard from './EntrenamientoCard';
import { PlanProvider } from '../context/PlanContext';
import { entrenamientos } from '../mocks/data';
import { sembrarPlan } from '../test-utils';

describe('componentes de presentación', () => {
  test('Loader muestra el texto recibido o uno por defecto', () => {
    const { rerender } = render(<Loader />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
    rerender(<Loader texto="Cargando ejercicios…" />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando ejercicios…');
  });

  test('ErrorMessage muestra el mensaje y ejecuta onReintentar al hacer clic', async () => {
    const onReintentar = jest.fn();
    render(<ErrorMessage mensaje="Servidor caído" onReintentar={onReintentar} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Servidor caído');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  test('ErrorMessage sin onReintentar no muestra el botón', () => {
    render(<ErrorMessage mensaje="Error" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  test('EstadoVacio muestra título y contenido', () => {
    render(<EstadoVacio titulo="Nada por aquí"><p>Agrega algo</p></EstadoVacio>);
    expect(screen.getByRole('heading', { name: 'Nada por aquí' })).toBeInTheDocument();
    expect(screen.getByText('Agrega algo')).toBeInTheDocument();
  });

  test('EjercicioItem muestra series, repeticiones, descanso y calorías', () => {
    const ejercicio = { nombre: 'Burpees', series: 8, repeticiones: '20 s', descansoSegundos: 10, calorias: 80, musculo: 'Cuerpo completo' };
    render(<ol><EjercicioItem ejercicio={ejercicio} numero={1} /></ol>);
    expect(screen.getByRole('heading', { name: 'Burpees' })).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('20 s')).toBeInTheDocument();
    expect(screen.getByText('10 s')).toBeInTheDocument();
    expect(screen.getByText('80 kcal')).toBeInTheDocument();
  });

  test('EjercicioItem muestra un guion cuando no hay descanso', () => {
    const ejercicio = { nombre: 'Trote', series: 1, repeticiones: '5 min', descansoSegundos: 0, calorias: 50, musculo: 'Piernas' };
    render(<ol><EjercicioItem ejercicio={ejercicio} numero={2} /></ol>);
    expect(screen.getByText('—')).toBeInTheDocument();
  });

  test('ResumenProgreso muestra sesiones, tiempo y calorías', () => {
    render(<ResumenProgreso resumen={{ sesiones: 3, minutos: 90, calorias: 420 }} />);
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('1 h 30 min')).toBeInTheDocument();
    expect(screen.getByText('420 kcal')).toBeInTheDocument();
  });

  test('EntrenamientoCard muestra datos, enlace al detalle y marca si está en el plan', () => {
    const tabata = entrenamientos.find((e) => e.id === 'hiit-tabata');
    sembrarPlan({ plan: [{ entrenamiento: tabata, dia: 'Lunes' }], sesiones: [] });
    render(
      <MemoryRouter>
        <PlanProvider>
          <EntrenamientoCard entrenamiento={tabata} />
        </PlanProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'HIIT Tabata' })).toBeInTheDocument();
    expect(screen.getByText('HIIT')).toHaveClass('chip--hiit');
    expect(screen.getByText('✓ En tu plan')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver detalle' })).toHaveAttribute('href', '/entrenamientos/hiit-tabata');
  });
});
