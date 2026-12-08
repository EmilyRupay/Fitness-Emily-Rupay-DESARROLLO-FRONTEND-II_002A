// Datos simulados del "backend".
// REST → entrenamientos (información general).
// GraphQL → detalle de cada entrenamiento (ejercicios, repeticiones y calorías).

export { CATEGORIAS, NIVELES } from '../utils/constantes';

export const entrenamientos = [
  {
    id: 'cardio-inicial',
    titulo: 'Cardio para empezar',
    categoria: 'Cardio',
    duracion: 25,
    nivel: 'Principiante',
    icono: '🏃‍♀️',
    entrenador: 'Camila Rojas',
    descripcion: 'Rutina suave para activar el corazón y mejorar la resistencia sin impacto fuerte.',
    color: ['#f97316', '#fb7185'],
  },
  {
    id: 'cardio-intervalos',
    titulo: 'Intervalos en cinta',
    categoria: 'Cardio',
    duracion: 35,
    nivel: 'Intermedio',
    icono: '🏃',
    entrenador: 'Diego Muñoz',
    descripcion: 'Cambios de ritmo en cinta o al aire libre para mejorar la capacidad aeróbica.',
    color: ['#ea580c', '#f59e0b'],
  },
  {
    id: 'fuerza-tren-superior',
    titulo: 'Fuerza tren superior',
    categoria: 'Fuerza',
    duracion: 45,
    nivel: 'Intermedio',
    icono: '💪',
    entrenador: 'Valentina Soto',
    descripcion: 'Pecho, espalda, hombros y brazos con mancuernas y peso corporal.',
    color: ['#4f46e5', '#7c3aed'],
  },
  {
    id: 'fuerza-piernas',
    titulo: 'Piernas y glúteos',
    categoria: 'Fuerza',
    duracion: 40,
    nivel: 'Avanzado',
    icono: '🦵',
    entrenador: 'Valentina Soto',
    descripcion: 'Sentadillas, zancadas y peso muerto para un tren inferior fuerte y estable.',
    color: ['#4338ca', '#2563eb'],
  },
  {
    id: 'fuerza-core',
    titulo: 'Core en casa',
    categoria: 'Fuerza',
    duracion: 20,
    nivel: 'Principiante',
    icono: '🧱',
    entrenador: 'Diego Muñoz',
    descripcion: 'Abdomen y zona lumbar sin equipamiento, ideal para hacer en cualquier lugar.',
    color: ['#6366f1', '#0ea5e9'],
  },
  {
    id: 'flex-yoga',
    titulo: 'Yoga de mañana',
    categoria: 'Flexibilidad',
    duracion: 30,
    nivel: 'Principiante',
    icono: '🧘‍♀️',
    entrenador: 'Isidora Pérez',
    descripcion: 'Secuencia de posturas para despertar el cuerpo y mejorar la movilidad.',
    color: ['#059669', '#14b8a6'],
  },
  {
    id: 'flex-estiramiento',
    titulo: 'Estiramiento post entreno',
    categoria: 'Flexibilidad',
    duracion: 15,
    nivel: 'Principiante',
    icono: '🤸',
    entrenador: 'Isidora Pérez',
    descripcion: 'Estiramientos guiados para recuperar después de una sesión exigente.',
    color: ['#0d9488', '#22c55e'],
  },
  {
    id: 'hiit-tabata',
    titulo: 'HIIT Tabata',
    categoria: 'HIIT',
    duracion: 20,
    nivel: 'Avanzado',
    icono: '⚡',
    entrenador: 'Camila Rojas',
    descripcion: 'Bloques de 20 segundos a máxima intensidad y 10 de descanso. Corto y exigente.',
    color: ['#dc2626', '#f97316'],
  },
];

// Detalle por entrenamiento (servido por GraphQL)
export const detalles = {
  'cardio-inicial': {
    equipamiento: ['Ninguno'],
    ejercicios: [
      { id: 'ci-1', nombre: 'Marcha en el lugar', series: 2, repeticiones: '3 min', descansoSegundos: 30, calorias: 30, musculo: 'Piernas' },
      { id: 'ci-2', nombre: 'Jumping jacks suaves', series: 3, repeticiones: '30 s', descansoSegundos: 30, calorias: 45, musculo: 'Cuerpo completo' },
      { id: 'ci-3', nombre: 'Rodillas al pecho', series: 3, repeticiones: '20', descansoSegundos: 40, calorias: 40, musculo: 'Core' },
      { id: 'ci-4', nombre: 'Paso lateral con brazos', series: 3, repeticiones: '1 min', descansoSegundos: 30, calorias: 50, musculo: 'Cuerpo completo' },
    ],
  },
  'cardio-intervalos': {
    equipamiento: ['Cinta de correr', 'Reloj o cronómetro'],
    ejercicios: [
      { id: 'cv-1', nombre: 'Trote de calentamiento', series: 1, repeticiones: '5 min', descansoSegundos: 0, calorias: 50, musculo: 'Piernas' },
      { id: 'cv-2', nombre: 'Sprint', series: 8, repeticiones: '1 min', descansoSegundos: 90, calorias: 180, musculo: 'Piernas' },
      { id: 'cv-3', nombre: 'Trote de vuelta a la calma', series: 1, repeticiones: '5 min', descansoSegundos: 0, calorias: 45, musculo: 'Piernas' },
    ],
  },
  'fuerza-tren-superior': {
    equipamiento: ['Mancuernas', 'Banco'],
    ejercicios: [
      { id: 'ft-1', nombre: 'Press de banca con mancuernas', series: 4, repeticiones: '10', descansoSegundos: 90, calorias: 60, musculo: 'Pecho' },
      { id: 'ft-2', nombre: 'Remo con mancuerna', series: 4, repeticiones: '12', descansoSegundos: 60, calorias: 55, musculo: 'Espalda' },
      { id: 'ft-3', nombre: 'Press militar', series: 3, repeticiones: '10', descansoSegundos: 60, calorias: 45, musculo: 'Hombros' },
      { id: 'ft-4', nombre: 'Curl de bíceps', series: 3, repeticiones: '12', descansoSegundos: 45, calorias: 30, musculo: 'Brazos' },
      { id: 'ft-5', nombre: 'Fondos en banco', series: 3, repeticiones: '15', descansoSegundos: 45, calorias: 35, musculo: 'Tríceps' },
    ],
  },
  'fuerza-piernas': {
    equipamiento: ['Barra', 'Discos', 'Mancuernas'],
    ejercicios: [
      { id: 'fp-1', nombre: 'Sentadilla con barra', series: 5, repeticiones: '8', descansoSegundos: 120, calorias: 90, musculo: 'Cuádriceps' },
      { id: 'fp-2', nombre: 'Peso muerto rumano', series: 4, repeticiones: '10', descansoSegundos: 90, calorias: 75, musculo: 'Isquiotibiales' },
      { id: 'fp-3', nombre: 'Zancadas caminando', series: 3, repeticiones: '12 por pierna', descansoSegundos: 60, calorias: 60, musculo: 'Glúteos' },
      { id: 'fp-4', nombre: 'Elevación de talones', series: 4, repeticiones: '15', descansoSegundos: 45, calorias: 25, musculo: 'Pantorrillas' },
    ],
  },
  'fuerza-core': {
    equipamiento: ['Mat'],
    ejercicios: [
      { id: 'fc-1', nombre: 'Plancha frontal', series: 3, repeticiones: '40 s', descansoSegundos: 30, calorias: 25, musculo: 'Core' },
      { id: 'fc-2', nombre: 'Crunch bicicleta', series: 3, repeticiones: '20', descansoSegundos: 30, calorias: 30, musculo: 'Oblicuos' },
      { id: 'fc-3', nombre: 'Superman', series: 3, repeticiones: '15', descansoSegundos: 30, calorias: 20, musculo: 'Zona lumbar' },
    ],
  },
  'flex-yoga': {
    equipamiento: ['Mat', 'Bloque de yoga (opcional)'],
    ejercicios: [
      { id: 'fy-1', nombre: 'Saludo al sol', series: 3, repeticiones: '1 secuencia', descansoSegundos: 20, calorias: 30, musculo: 'Cuerpo completo' },
      { id: 'fy-2', nombre: 'Perro boca abajo', series: 3, repeticiones: '45 s', descansoSegundos: 15, calorias: 15, musculo: 'Espalda' },
      { id: 'fy-3', nombre: 'Guerrero II', series: 2, repeticiones: '30 s por lado', descansoSegundos: 15, calorias: 20, musculo: 'Piernas' },
      { id: 'fy-4', nombre: 'Postura del niño', series: 2, repeticiones: '1 min', descansoSegundos: 0, calorias: 10, musculo: 'Espalda' },
    ],
  },
  'flex-estiramiento': {
    equipamiento: ['Mat'],
    ejercicios: [
      { id: 'fe-1', nombre: 'Estiramiento de cuádriceps', series: 2, repeticiones: '30 s por pierna', descansoSegundos: 0, calorias: 8, musculo: 'Cuádriceps' },
      { id: 'fe-2', nombre: 'Estiramiento de isquiotibiales', series: 2, repeticiones: '30 s por pierna', descansoSegundos: 0, calorias: 8, musculo: 'Isquiotibiales' },
      { id: 'fe-3', nombre: 'Apertura de pecho', series: 2, repeticiones: '30 s', descansoSegundos: 0, calorias: 6, musculo: 'Pecho' },
    ],
  },
  'hiit-tabata': {
    equipamiento: ['Ninguno'],
    ejercicios: [
      { id: 'ht-1', nombre: 'Burpees', series: 8, repeticiones: '20 s', descansoSegundos: 10, calorias: 80, musculo: 'Cuerpo completo' },
      { id: 'ht-2', nombre: 'Mountain climbers', series: 8, repeticiones: '20 s', descansoSegundos: 10, calorias: 70, musculo: 'Core' },
      { id: 'ht-3', nombre: 'Sentadilla con salto', series: 8, repeticiones: '20 s', descansoSegundos: 10, calorias: 75, musculo: 'Piernas' },
    ],
  },
};
