import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/workout/:id',
      name: 'workout',
      component: () => import('@/views/WorkoutView.vue'),
      props: true,
    },
  ],
});

export default router;
