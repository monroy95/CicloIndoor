<script setup lang="ts">
import { formatTime } from '@/composables/useWorkoutTimer';

defineProps<{
  timeRemaining: number;
  elapsedTotal: number;
  color: string;
}>();
</script>

<template>
  <div class="text-center mb-8">
    <div
      class="text-7xl sm:text-8xl font-bold mb-2 tabular-nums"
      :style="{ color }"
    >
      {{ formatTime(timeRemaining) }}
    </div>
    <div class="text-gray-400 text-lg">Tiempo restante</div>
    <div class="mt-4 text-gray-500">
      Transcurrido: {{ formatTime(elapsedTotal) }}
    </div>
  </div>
</template>
