import { gql } from '@apollo/client';

// Ejercicios, repeticiones y calorías de un entrenamiento.
export const GET_DETALLE_ENTRENAMIENTO = gql`
  query GetDetalleEntrenamiento($id: ID!) {
    detalleEntrenamiento(entrenamientoId: $id) {
      id
      caloriasQuemadas
      totalEjercicios
      equipamiento
      ejercicios {
        id
        nombre
        series
        repeticiones
        descansoSegundos
        calorias
        musculo
      }
    }
  }
`;

// Registra una sesión completada y devuelve las calorías quemadas.
export const REGISTRAR_SESION = gql`
  mutation RegistrarSesion($entrenamientoId: ID!, $duracion: Int!) {
    registrarSesion(entrenamientoId: $entrenamientoId, duracion: $duracion) {
      id
      entrenamientoId
      fecha
      duracion
      caloriasQuemadas
    }
  }
`;
