import { onBeforeUnmount, watch, type Ref } from 'vue';

type WakeLockSentinel = { release: () => Promise<void> } | null;

export function useWakeLock(active: Ref<boolean>) {
  let sentinel: WakeLockSentinel = null;

  const request = async () => {
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinel> };
      };
      if (nav.wakeLock) {
        sentinel = await nav.wakeLock.request('screen');
      }
    } catch (err) {
      console.warn('Wake Lock error:', err);
    }
  };

  const release = async () => {
    try {
      await sentinel?.release();
    } catch {
      /* noop */
    }
    sentinel = null;
  };

  watch(
    active,
    (on) => {
      if (on) void request();
      else void release();
    },
    { immediate: true }
  );

  onBeforeUnmount(() => {
    void release();
  });
}
