import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Theme } from '@/types'

/**
 * Application-wide state store
 */
export const useAppStore = defineStore(
  'app',
  () => {
    // State
    const theme = ref<Theme>('system')
    const sidebarOpen = ref(true)
    const loading = ref(false)

    // Getters
    const isDarkMode = computed(() => {
      if (theme.value === 'system') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches
      }
      return theme.value === 'dark'
    })

    const isLoading = computed(() => loading.value)

    // Actions
    function setTheme(newTheme: Theme) {
      theme.value = newTheme
      applyTheme(newTheme)
    }

    function toggleSidebar() {
      sidebarOpen.value = !sidebarOpen.value
    }

    function setLoading(value: boolean) {
      loading.value = value
    }

    function applyTheme(themeValue: Theme) {
      const root = document.documentElement

      if (themeValue === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        root.setAttribute('data-theme', prefersDark ? 'dark' : 'light')
      } else {
        root.setAttribute('data-theme', themeValue)
      }
    }

    // Initialize theme on store creation
    applyTheme(theme.value)

    // Listen for system theme changes
    if (typeof window !== 'undefined') {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (theme.value === 'system') {
          applyTheme('system')
        }
      })
    }

    return {
      // State
      theme,
      sidebarOpen,
      loading,

      // Getters
      isDarkMode,
      isLoading,

      // Actions
      setTheme,
      toggleSidebar,
      setLoading
    }
  },
  {
    persist: {
      key: 'app-store',
      paths: ['theme', 'sidebarOpen']
    }
  }
)
