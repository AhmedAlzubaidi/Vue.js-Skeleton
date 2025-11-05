import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { RouteNames } from '@/types/router.types'
import { setupRouterGuards } from './guards'

/**
 * Route definitions with lazy loading
 */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: RouteNames.Home,
    component: () => import('@/views/home-view.vue'),
    meta: {
      title: 'Home',
      layout: 'default',
      showInNav: true
    }
  },
  {
    path: '/about',
    name: RouteNames.About,
    component: () => import('@/views/about-view.vue'),
    meta: {
      title: 'About',
      layout: 'default',
      showInNav: true
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: RouteNames.NotFound,
    component: () => import('@/views/not-found-view.vue'),
    meta: {
      title: 'Page Not Found',
      layout: 'blank'
    }
  }
]

/**
 * Create router instance
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

/**
 * Setup navigation guards
 */
setupRouterGuards(router)

export default router
