import type { Router } from 'vue-router'
import type { RouteMeta } from '@/types/router.types'

/**
 * Setup navigation guards
 */
export function setupRouterGuards(router: Router): void {
  /**
   * Global before guard for authentication and authorization
   */
  router.beforeEach((to, from, next) => {
    const meta = to.meta as RouteMeta

    // Update document title
    if (meta.title) {
      document.title = `${meta.title} | ${import.meta.env.VITE_APP_TITLE}`
    } else {
      document.title = import.meta.env.VITE_APP_TITLE
    }

    // Check authentication requirement
    if (meta.requiresAuth) {
      // TODO: Implement authentication check
      // Example:
      // const authStore = useAuthStore()
      // if (!authStore.isAuthenticated) {
      //   return next({ name: 'login', query: { redirect: to.fullPath } })
      // }

      // Check role requirements
      if (meta.roles && meta.roles.length > 0) {
        // TODO: Implement role check
        // const hasRequiredRole = meta.roles.some(role => authStore.hasRole(role))
        // if (!hasRequiredRole) {
        //   return next({ name: 'unauthorized' })
        // }
      }
    }

    next()
  })

  /**
   * Global after guard for analytics and cleanup
   */
  router.afterEach((to, from) => {
    // Track page view if analytics is enabled
    if (import.meta.env.VITE_ENABLE_ANALYTICS === 'true') {
      // TODO: Implement analytics tracking
      // trackPageView(to.path)
    }

    // Clean up any pending operations from previous route
    // This is a good place to cancel pending API requests, etc.
  })

  /**
   * Global error handler
   */
  router.onError((error) => {
    console.error('Router error:', error)
    // TODO: Send to error tracking service
  })
}

/**
 * Type guard to check if route meta has authentication requirement
 */
export function requiresAuth(meta: RouteMeta): boolean {
  return meta.requiresAuth === true
}

/**
 * Type guard to check if user has required role
 */
export function hasRequiredRole(userRoles: string[], requiredRoles: string[]): boolean {
  return requiredRoles.some((role) => userRoles.includes(role))
}
