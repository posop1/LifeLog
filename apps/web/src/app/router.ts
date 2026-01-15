import { createRouter, createWebHistory } from 'vue-router';
import { HomePage } from '@/pages/home';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/health',
      name: 'health',
      component: () => import('@/pages/health').then((m) => m.HealthPage),
    },
    {
      path: '/pomodoro',
      name: 'pomodoro',
      component: () => import('@/pages/pomodoro').then((m) => m.PomodoroPage),
    },
  ],
});
