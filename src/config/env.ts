/**
 * Environment configuration
 * Type-safe access to environment variables
 */

interface EnvConfig {
  readonly appTitle: string
  readonly appVersion: string
  readonly apiBaseUrl: string
  readonly enableAnalytics: boolean
  readonly isDevelopment: boolean
  readonly isProduction: boolean
  readonly isTest: boolean
}

/**
 * Parse and validate environment variables
 */
function parseEnv(): EnvConfig {
  return {
    appTitle: import.meta.env.VITE_APP_TITLE || 'Vue App',
    appVersion: import.meta.env.VITE_APP_VERSION || '0.1.0',
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
    enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    isDevelopment: import.meta.env.DEV,
    isProduction: import.meta.env.PROD,
    isTest: import.meta.env.MODE === 'test'
  }
}

export const env = parseEnv()

/**
 * Validate required environment variables
 */
export function validateEnv(): void {
  const required: (keyof EnvConfig)[] = ['apiBaseUrl']

  const missing = required.filter((key) => !env[key])

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
  }
}
