<script setup lang="ts">
defineProps<{
  percentage: number;
  color: string;
  currentStep: number;
  totalSteps: number;
}>();
</script>

<template>
  <div>
    <div class="flex justify-between text-sm text-gray-400 mb-2">
      <span>Progreso Total</span>
      <span>{{ currentStep }} / {{ totalSteps }}</span>
    </div>
    <div class="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
      <div
        class="h-full transition-all duration-1000 rounded-full"
        :style="{ width: `${percentage}%`, backgroundColor: color }"
      />
    </div>
  </div>
</template>
