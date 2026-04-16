import type { Workout } from '@/types/workout';

export const workouts: Workout[] = [
  {
    id: 'quemagrasas-40',
    title: 'Ciclo Indoor',
    subtitle: '40 Minutos Quemagrasas',
    description:
      'Rutina progresiva de intervalos: calentamiento, 4 bloques (ligero, moderado, intenso, muy intenso) y enfriamiento.',
    intervals: [
      { name: 'Calentamiento', duration: 300, intensity: 'Muy Ligera', color: '#6EE7B7', position: 'Sentado', block: 'Calentamiento' },

      { name: 'Intervalo 1 - Trabajo', duration: 120, intensity: 'Ligera', color: '#10B981', position: 'De Pie', block: 'Bloque 1' },
      { name: 'Intervalo 1 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 1' },
      { name: 'Intervalo 2 - Trabajo', duration: 120, intensity: 'Ligera', color: '#10B981', position: 'De Pie', block: 'Bloque 1' },
      { name: 'Intervalo 2 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 1' },
      { name: 'Intervalo 3 - Trabajo', duration: 120, intensity: 'Ligera', color: '#10B981', position: 'De Pie', block: 'Bloque 1' },
      { name: 'Intervalo 3 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 1' },

      { name: 'Intervalo 4 - Trabajo', duration: 120, intensity: 'Moderada', color: '#F59E0B', position: 'De Pie', block: 'Bloque 2' },
      { name: 'Intervalo 4 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 2' },
      { name: 'Intervalo 5 - Trabajo', duration: 120, intensity: 'Moderada', color: '#F59E0B', position: 'De Pie', block: 'Bloque 2' },
      { name: 'Intervalo 5 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 2' },
      { name: 'Intervalo 6 - Trabajo', duration: 120, intensity: 'Moderada', color: '#F59E0B', position: 'De Pie', block: 'Bloque 2' },
      { name: 'Intervalo 6 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 2' },

      { name: 'Intervalo 7 - Trabajo', duration: 120, intensity: 'Intensa', color: '#F97316', position: 'De Pie', block: 'Bloque 3' },
      { name: 'Intervalo 7 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 3' },
      { name: 'Intervalo 8 - Trabajo', duration: 120, intensity: 'Intensa', color: '#F97316', position: 'De Pie', block: 'Bloque 3' },
      { name: 'Intervalo 8 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 3' },
      { name: 'Intervalo 9 - Trabajo', duration: 120, intensity: 'Intensa', color: '#F97316', position: 'De Pie', block: 'Bloque 3' },
      { name: 'Intervalo 9 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 3' },

      { name: 'Intervalo 10 - Trabajo', duration: 120, intensity: 'Muy Intensa', color: '#EF4444', position: 'De Pie', block: 'Bloque 4' },
      { name: 'Intervalo 10 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 4' },
      { name: 'Intervalo 11 - Trabajo', duration: 120, intensity: 'Muy Intensa', color: '#EF4444', position: 'De Pie', block: 'Bloque 4' },
      { name: 'Intervalo 11 - Descanso', duration: 60, intensity: 'Recuperación', color: '#6EE7B7', position: 'Sentado', block: 'Bloque 4' },
      { name: 'Intervalo 12 - Trabajo', duration: 120, intensity: 'Muy Intensa', color: '#EF4444', position: 'De Pie', block: 'Bloque 4' },

      { name: 'Enfriamiento', duration: 180, intensity: 'Muy Ligera', color: '#6EE7B7', position: 'Sentado', block: 'Enfriamiento' },
    ],
  },
];

export const getWorkoutById = (id: string): Workout | undefined =>
  workouts.find((w) => w.id === id);
