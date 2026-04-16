<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { Bike, Clock } from 'lucide-vue-next';
import { workouts } from '@/data/workouts';
import { formatTime } from '@/composables/useWorkoutTimer';

const totalFor = (id: string) =>
  workouts
    .find((w) => w.id === id)!
    .intervals.reduce((a, i) => a + i.duration, 0);
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white p-6">
    <div class="max-w-3xl mx-auto">
      <header class="flex items-center gap-3 mb-8">
        <div class="bg-blue-600 rounded-xl p-3">
          <Bike :size="28" />
        </div>
        <div>
          <h1 class="text-3xl font-bold">Ciclo Indoor</h1>
          <p class="text-gray-400 text-sm">Elige una rutina para empezar</p>
        </div>
      </header>

      <section class="grid gap-4 sm:grid-cols-2">
        <RouterLink
          v-for="w in workouts"
          :key="w.id"
          :to="{ name: 'workout', params: { id: w.id } }"
          class="group bg-gray-800 hover:bg-gray-700 transition-colors rounded-2xl p-6 shadow-lg border border-gray-700"
        >
          <div class="flex items-center justify-between mb-3">
            <h2 class="text-xl font-semibold group-hover:text-blue-400">
              {{ w.title }}
            </h2>
            <span
              class="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-900 px-2 py-1 rounded-full"
            >
              <Clock :size="14" />
              {{ formatTime(totalFor(w.id)) }}
            </span>
          </div>
          <p class="text-gray-400 text-sm mb-2">{{ w.subtitle }}</p>
          <p v-if="w.description" class="text-gray-500 text-xs leading-relaxed">
            {{ w.description }}
          </p>
        </RouterLink>
      </section>
    </div>
  </div>
</template>
