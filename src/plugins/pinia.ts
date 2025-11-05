import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

/**
 * Create and configure Pinia store
 */
export const pinia = createPinia()

// Add persistence plugin
pinia.use(piniaPluginPersistedstate)
