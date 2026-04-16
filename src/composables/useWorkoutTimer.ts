import { computed, onBeforeUnmount, ref } from 'vue';
import type { Interval } from '@/types/workout';

export function useWorkoutTimer(intervals: Interval[]) {
  const currentIndex = ref(0);
  const timeRemaining = ref(intervals[0]?.duration ?? 0);
  const isRunning = ref(false);
  const isCompleted = ref(false);

  let tickId: number | null = null;

  const currentInterval = computed(() => intervals[currentIndex.value]);
  const totalDuration = computed(() =>
    intervals.reduce((acc, i) => acc + i.duration, 0)
  );
  const elapsedTotal = computed(() => {
    const past = intervals
      .slice(0, currentIndex.value)
      .reduce((acc, i) => acc + i.duration, 0);
    const current =
      (currentInterval.value?.duration ?? 0) - timeRemaining.value;
    return past + current;
  });
  const progressPercentage = computed(() =>
    totalDuration.value ? (elapsedTotal.value / totalDuration.value) * 100 : 0
  );

  const stopTick = () => {
    if (tickId !== null) {
      clearInterval(tickId);
      tickId = null;
    }
  };

  const tick = () => {
    if (timeRemaining.value > 1) {
      timeRemaining.value -= 1;
      return;
    }
    // current interval finished
    if (currentIndex.value < intervals.length - 1) {
      currentIndex.value += 1;
      timeRemaining.value = intervals[currentIndex.value].duration;
    } else {
      timeRemaining.value = 0;
      isRunning.value = false;
      isCompleted.value = true;
      stopTick();
    }
  };

  const play = () => {
    if (isCompleted.value) return;
    if (isRunning.value) return;
    isRunning.value = true;
    tickId = window.setInterval(tick, 1000);
  };

  const pause = () => {
    isRunning.value = false;
    stopTick();
  };

  const toggle = () => (isRunning.value ? pause() : play());

  const reset = () => {
    stopTick();
    currentIndex.value = 0;
    timeRemaining.value = intervals[0]?.duration ?? 0;
    isRunning.value = false;
    isCompleted.value = false;
  };

  const skipNext = () => {
    if (currentIndex.value < intervals.length - 1) {
      currentIndex.value += 1;
      timeRemaining.value = intervals[currentIndex.value].duration;
    }
  };

  const skipPrev = () => {
    if (currentIndex.value > 0) {
      currentIndex.value -= 1;
      timeRemaining.value = intervals[currentIndex.value].duration;
    } else {
      timeRemaining.value = intervals[0].duration;
    }
  };

  onBeforeUnmount(stopTick);

  return {
    currentIndex,
    currentInterval,
    timeRemaining,
    isRunning,
    isCompleted,
    totalDuration,
    elapsedTotal,
    progressPercentage,
    play,
    pause,
    toggle,
    reset,
    skipNext,
    skipPrev,
  };
}

export const formatTime = (seconds: number): string => {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};
