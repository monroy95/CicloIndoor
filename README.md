# Ciclo Indoor

App Vue 3 para rutinas de ciclo indoor por intervalos. Migrada desde un componente React (`base.tsx`) a un proyecto moderno listo para crecer.

## Stack

- **Vue 3** (`<script setup>` + TypeScript)
- **Vite** (dev server y build)
- **Vue Router** (multi-rutina vía `/workout/:id`)
- **Pinia** (preparado para estado global futuro)
- **Tailwind CSS** (UI)
- **lucide-vue-next** (iconos)

## Estructura

```
src/
  components/        # WorkoutPlayer, TimerDisplay, ProgressBar
  composables/       # useWorkoutTimer, useWakeLock
  data/              # workouts.ts (catálogo de rutinas)
  router/            # rutas
  types/             # tipos de dominio (Workout, Interval)
  views/             # HomeView, WorkoutView
```

## Scripts

```bash
npm install
npm run dev       # desarrollo
npm run build     # build de producción (type-check incluido)
npm run preview   # previsualizar build
```

## Features actuales

- Catálogo de rutinas en `/` con duración total.
- Player con play/pause, reset y saltar intervalo (prev/next).
- Wake Lock: mantiene la pantalla encendida mientras está en marcha.
- Totalmente tipado con TypeScript.

## Ideas para extender

- Nuevas rutinas: agregar objetos a `src/data/workouts.ts`.
- Persistencia de historial de entrenamientos con Pinia + `localStorage`.
- Sonidos al cambiar de intervalo (Web Audio API).
- Perfiles/usuarios, ajuste de duración, BPM objetivo.
- PWA (instalable, offline) con `vite-plugin-pwa`.
- Estadísticas y gráficas (por ejemplo con Chart.js).

## Migración desde `base.tsx`

La lógica original se dividió en:
- Datos → `src/data/workouts.ts`
- Timer + progreso → `src/composables/useWorkoutTimer.ts`
- Pantalla encendida → `src/composables/useWakeLock.ts`
- UI → `src/components/WorkoutPlayer.vue` + `TimerDisplay.vue` + `ProgressBar.vue`

El archivo `base.tsx` puede eliminarse una vez verifiques que todo funciona.
