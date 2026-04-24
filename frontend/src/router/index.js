import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { public: true },
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('@/views/DashboardView.vue'),
  },
  {
    path: '/books',
    name: 'Books',
    component: () => import('@/views/BooksView.vue'),
  },
  {
    path: '/books/:id',
    name: 'BookDetail',
    component: () => import('@/views/BookDetailView.vue'),
  },
  {
    path: '/history',
    name: 'BorrowHistory',
    component: () => import('@/views/BorrowHistoryView.vue'),
  },
  {
    path: '/recommendations',
    name: 'Recommendations',
    component: () => import('@/views/RecommendationsView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ── Navigation guard: redirect unauthenticated users to /login ────────────
router.beforeEach((to) => {
  const isAuthenticated = !!localStorage.getItem('access_token')
  if (!to.meta.public && !isAuthenticated) return '/login'
})

export default router
