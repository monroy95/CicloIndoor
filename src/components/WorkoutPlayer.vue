<script setup lang="ts">
import { Play, Pause, RotateCcw, SkipBack, SkipForward } from 'lucide-vue-next';
import type { Workout } from '@/types/workout';
import { useWorkoutTimer, formatTime } from '@/composables/useWorkoutTimer';
import { useWakeLock } from '@/composables/useWakeLock';
import TimerDisplay from './TimerDisplay.vue';
import ProgressBar from './ProgressBar.vue';

const props = defineProps<{ workout: Workout }>();

const {
  currentIndex,
  currentInterval,
  timeRemaining,
  isRunning,
  isCompleted,
  totalDuration,
  elapsedTotal,
  progressPercentage,
  toggle,
  reset,
  skipNext,
  skipPrev,
} = useWorkoutTimer(props.workout.intervals);

useWakeLock(isRunning);
</script>

<template>
  <div class="bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
    <template v-if="!isCompleted && currentInterval">
      <div class="text-center mb-6">
        <span class="text-sm text-gray-400 uppercase tracking-wider">
          {{ currentInterval.block }}
        </span>
        <h2 class="text-xl font-semibold mt-1">{{ currentInterval.name }}</h2>
      </div>

      <TimerDisplay
        :time-remaining="timeRemaining"
        :elapsed-total="elapsedTotal"
        :color="currentInterval.color"
      />

      <div class="grid grid-cols-2 gap-4 sm:gap-6 mb-8">
        <div class="bg-gray-700 rounded-xl p-4 sm:p-6 text-center">
          <div class="text-sm text-gray-400 mb-2">Intensidad</div>
          <div
            class="text-xl sm:text-2xl font-bold"
            :style="{ color: currentInterval.color }"
          >
            {{ currentInterval.intensity }}
          </div>
        </div>
        <div class="bg-gray-700 rounded-xl p-4 sm:p-6 text-center">
          <div class="text-sm text-gray-400 mb-2">Posición</div>
          <div class="text-xl sm:text-2xl font-bold">
            {{ currentInterval.position }}
          </div>
        </div>
      </div>

      <div class="mb-8">
        <ProgressBar
          :percentage="progressPercentage"
          :color="currentInterval.color"
          :current-step="currentIndex + 1"
          :total-steps="workout.intervals.length"
        />
      </div>

      <div class="flex items-center gap-3 sm:gap-4 justify-center">
        <button
          class="bg-gray-700 hover:bg-gray-600 text-white rounded-full p-4 transition-colors shadow-lg disabled:opacity-40"
          :disabled="currentIndex === 0"
          aria-label="Anterior"
          @click="skipPrev"
        >
          <SkipBack :size="22" />
        </button>
        <button
          class="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-6 transition-colors shadow-lg"
          :aria-label="isRunning ? 'Pausar' : 'Reproducir'"
          @click="toggle"
        >
          <Pause v-if="isRunning" :size="32" />
          <Play v-else :size="32" />
        </button>
        <button
          class="bg-gray-700 hover:bg-gray-600 text-white rounded-full p-6 transition-colors shadow-lg"
          aria-label="Reiniciar"
          @click="reset"
        >
          <RotateCcw :size="28" />
        </button>
        <button
          class="bg-gray-700 hover:bg-gray-600 text-white rounded-full p-4 transition-colors shadow-lg disabled:opacity-40"
          :disabled="currentIndex === workout.intervals.length - 1"
          aria-label="Siguiente"
          @click="skipNext"
        >
          <SkipForward :size="22" />
        </button>
      </div>
    </template>

    <div v-else class="text-center py-12">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="text-3xl font-bold mb-4">¡Entrenamiento Completado!</h2>
      <p class="text-gray-400 mb-8">Excelente trabajo.</p>
      <button
        class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl transition-colors text-lg font-semibold"
        @click="reset"
      >
        Volver a Empezar
      </button>
    </div>
  </div>

  <p v-if="!isCompleted" class="text-center mt-6 text-gray-500 text-sm">
    Tiempo total estimado: {{ formatTime(totalDuration) }}
  </p>
</template>
