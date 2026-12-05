import { ViteSSG } from 'vite-ssg'
import type { RouteRecordRaw } from 'vue-router'
import App from './App.vue'
import { reveal } from './directives/reveal'

import '@fontsource-variable/fraunces'
import '@fontsource-variable/figtree'
import './styles/main.css'

const routes: RouteRecordRaw[] = [
  { path: '/', component: () => import('./pages/HomePage.vue') },
  { path: '/projecten', component: () => import('./pages/ProjectsPage.vue') },
  { path: '/werkwijze', component: () => import('./pages/ProcessPage.vue') },
  { path: '/404', component: () => import('./pages/NotFoundPage.vue') },
  { path: '/:pathMatch(.*)*', component: () => import('./pages/NotFoundPage.vue') },
]

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash }
      return { top: 0 }
    },
  },
  ({ app }) => {
    app.directive('reveal', reveal)
  },
)
