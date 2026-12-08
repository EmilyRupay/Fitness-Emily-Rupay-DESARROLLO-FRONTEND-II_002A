import { useMutation } from '@apollo/client';
import { REGISTRAR_SESION } from '../graphql/queries';
import { usePlan } from '../context/PlanContext';

// Envía la mutation RegistrarSesion y guarda la sesión en el historial del usuario.
export default function useRegistrarSesion() {
  const { agregarSesion } = usePlan();
  const [mutar, { loading, error, data, reset }] = useMutation(REGISTRAR_SESION);

  const registrar = async (entrenamiento, duracion) => {
    try {
      const { data: respuesta } = await mutar({
        variables: { entrenamientoId: entrenamiento.id, duracion },
      });
      const sesion = { ...respuesta.registrarSesion, titulo: entrenamiento.titulo };
      agregarSesion(sesion);
      return sesion;
    } catch {
      // El error queda disponible en `error` para mostrarlo en la interfaz
      return null;
    }
  };

  return { registrar, loading, error, sesion: data?.registrarSesion ?? null, reset };
}
