import { createRouter, createWebHistory } from '@ionic/vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import TabsPage from '../views/TabsPage.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/tabs/home',
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginPage.vue'),
    // meta.requiresAuth absent → route publique
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/home',
      },
      {
        path: 'home',
        name: 'home',
        component: () => import('../views/HomePage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'category/:mediaType',
        name: 'category',
        component: () => import('../views/CategoryPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'create',
        name: 'create',
        component: () => import('../views/CreateReviewPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'notifications',
        name: 'notifications',
        component: () => import('../views/NotificationsPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'profile/:uid?',
        name: 'profile',
        component: () => import('../views/ProfilePage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'review/:id',
        name: 'review-detail',
        component: () => import('../views/ReviewDetailPage.vue'),
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/tabs/home',
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach((to) => {
  const { user, isLoading } = useAuth();

  // On attend que Firebase ait vérifié si on est connecté
  if (isLoading.value) return true;

  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

  if (requiresAuth && !user.value) {
    // Pas connecté -> Login
    return '/login';
  } else if (to.path === '/login' && user.value) {
    // Déjà connecté -> Home
    return '/tabs/home';
  }
});
export default router;
