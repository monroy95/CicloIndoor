<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { ChevronLeft } from 'lucide-vue-next';
import WorkoutPlayer from '@/components/WorkoutPlayer.vue';
import { getWorkoutById } from '@/data/workouts';

const props = defineProps<{ id: string }>();
const router = useRouter();

const workout = computed(() => getWorkoutById(props.id));
</script>

<template>
  <div class="min-h-screen bg-gray-900 text-white p-4 sm:p-6">
    <div class="max-w-2xl mx-auto">
      <button
        class="inline-flex items-center gap-1 text-gray-400 hover:text-white mb-4"
        @click="router.push({ name: 'home' })"
      >
        <ChevronLeft :size="20" />
        <span>Volver</span>
      </button>

      <template v-if="workout">
        <header class="text-center mb-6">
          <h1 class="text-3xl font-bold">{{ workout.title }}</h1>
          <p class="text-gray-400">{{ workout.subtitle }}</p>
        </header>
        <WorkoutPlayer :workout="workout" />
      </template>

      <div v-else class="text-center py-16 text-gray-400">
        Rutina no encontrada.
      </div>
    </div>
  </div>
</template>
