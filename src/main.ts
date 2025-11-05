import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { pinia } from './plugins/pinia'
import { validateEnv } from './config/env'

// Import styles
import './assets/styles/main.css'

// Validate environment variables
try {
  validateEnv()
} catch (error) {
  console.error('Environment validation failed:', error)
}

// Create app instance
const app = createApp(App)

// Register plugins
app.use(pinia)
app.use(router)

// Global error handler
app.config.errorHandler = (err, instance, info) => {
  console.error('Global error:', err)
  console.error('Component:', instance)
  console.error('Error info:', info)

  // TODO: Send to error tracking service (e.g., Sentry)
}

// Mount app
app.mount('#app')
