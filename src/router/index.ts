import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    { path: '/search', name: 'search', component: () => import('../views/SearchView.vue') },
    { path: '/watch/:id', name: 'watch', component: () => import('../views/WatchView.vue') },
    { path: '/setup', name: 'setup', component: () => import('../views/SetupView.vue') },
  ],
})
