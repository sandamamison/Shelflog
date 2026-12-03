import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';

import TabsPage from '../views/TabsPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/tabs/home',
  },
  {
    path: '/login',
    component: () => import('@/views/LoginPage.vue'),
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/home',
      },
      // Dev 2: Feed & Social
      {
        path: 'home',
        component: () => import('@/views/HomePage.vue'),
      },
      {
        path: 'category/:mediaType',
        component: () => import('@/views/CategoryPage.vue'),
      },
      {
        path: 'review/:id',
        component: () => import('@/views/ReviewDetailPage.vue'),
      },
      {
        path: 'notifications',
        component: () => import('@/views/NotificationsPage.vue'),
      },
      // Dev 1: Auth & Creation (placeholders pour éviter les conflits)
      {
        path: 'create',
        component: () => import('@/views/CreateReviewPage.vue'),
      },
      {
        path: 'profile',
        component: () => import('@/views/ProfilePage.vue'),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
