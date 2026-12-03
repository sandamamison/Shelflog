import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import TabsPage from '../views/TabsPage.vue';

const routes: Array<RouteRecordRaw> = [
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
        path: 'category/:type',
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
        path: 'profile/:uid',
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
  // Fallback : toute route inconnue → home
  {
    path: '/:pathMatch(.*)*',
    redirect: '/tabs/home',
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// ⚠️ Le navigation guard est ajouté à l'étape 5 (ne pas le mettre maintenant,
// useAuth n'existe pas encore). On le branchera ici plus tard.

export default router;
