/**
 * Test utilities and helpers
 */

import { render, type RenderOptions } from '@testing-library/vue'
import { createPinia } from 'pinia'
import { createRouter, createMemoryHistory } from 'vue-router'
import type { Router } from 'vue-router'

/**
 * Create test router instance
 */
export function createTestRouter(): Router {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/',
        name: 'home',
        component: { template: '<div>Home</div>' }
      }
    ]
  })
}

/**
 * Enhanced render function with default providers
 */
export function renderWithProviders(
  component: Parameters<typeof render>[0],
  options?: RenderOptions
) {
  const pinia = createPinia()
  const router = createTestRouter()

  return render(component, {
    global: {
      plugins: [pinia, router],
      ...options?.global
    },
    ...options
  })
}

/**
 * Wait for async operations to complete
 */
export function flushPromises(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0)
  })
}

/**
 * Create mock API response
 */
export function createMockResponse<T>(data: T, success: boolean = true) {
  return {
    data,
    success,
    message: success ? 'Success' : 'Error'
  }
}
