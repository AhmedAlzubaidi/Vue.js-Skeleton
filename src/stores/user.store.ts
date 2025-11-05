import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * User data interface
 */
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  roles: string[]
}

/**
 * User store for authentication and user data
 */
export const useUserStore = defineStore(
  'user',
  () => {
    // State
    const user = ref<User | null>(null)
    const token = ref<string | null>(null)

    // Getters
    const isAuthenticated = computed(() => !!token.value && !!user.value)

    const userName = computed(() => user.value?.name || 'Guest')

    const userRoles = computed(() => user.value?.roles || [])

    // Actions
    function setUser(userData: User) {
      user.value = userData
    }

    function setToken(tokenValue: string) {
      token.value = tokenValue
    }

    function hasRole(role: string): boolean {
      return userRoles.value.includes(role)
    }

    function hasAnyRole(roles: string[]): boolean {
      return roles.some((role) => hasRole(role))
    }

    function hasAllRoles(roles: string[]): boolean {
      return roles.every((role) => hasRole(role))
    }

    async function login(email: string, password: string): Promise<void> {
      try {
        // TODO: Implement actual login API call
        // const response = await authService.login(email, password)
        // setToken(response.token)
        // setUser(response.user)

        // Mock implementation
        setToken('mock-token')
        setUser({
          id: '1',
          email,
          name: 'John Doe',
          roles: ['user']
        })
      } catch (error) {
        console.error('Login failed:', error)
        throw error
      }
    }

    async function logout(): Promise<void> {
      try {
        // TODO: Implement actual logout API call
        // await authService.logout()

        user.value = null
        token.value = null
      } catch (error) {
        console.error('Logout failed:', error)
        throw error
      }
    }

    async function fetchUser(): Promise<void> {
      if (!token.value) {
        return
      }

      try {
        // TODO: Implement actual user fetch API call
        // const userData = await userService.getCurrentUser()
        // setUser(userData)
      } catch (error) {
        console.error('Failed to fetch user:', error)
        // Clear auth state on error
        user.value = null
        token.value = null
        throw error
      }
    }

    return {
      // State
      user,
      token,

      // Getters
      isAuthenticated,
      userName,
      userRoles,

      // Actions
      setUser,
      setToken,
      hasRole,
      hasAnyRole,
      hasAllRoles,
      login,
      logout,
      fetchUser
    }
  },
  {
    persist: {
      key: 'user-store',
      paths: ['token']
    }
  }
)
